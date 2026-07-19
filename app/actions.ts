"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { buildEvidencePackManifest, sha256Hex } from "@/lib/evidence"
import { computeDecisionHash } from "@/lib/anchoring"
import { createCaseCheckout, paymentsEnabled } from "@/lib/payments"
import { evidenceTypeFromMime, saveEvidenceFile } from "@/lib/storage"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const MVP_POLICY_VERSION = "policy/v0-super-admin"

const MAX_EVIDENCE_FILES = 10
const MAX_FILE_BYTES = 25 * 1024 * 1024 // 25 MB per file
const MAX_TOTAL_BYTES = 90 * 1024 * 1024 // 90 MB per submission

const createCaseSchema = z.object({
    subjectType: z.enum(["person", "account", "object", "process"]),
    subjectLabel: z.string().trim().min(2).max(200),
    scope: z.enum(["account", "resource"]),
    resourceUrl: z.string().trim().url().max(2048).optional().or(z.literal("")),
    claimType: z.enum(["ownership", "authenticity", "process"]),
    claimStatement: z.string().trim().min(10).max(2000),
    evidenceUrl: z.string().trim().url().max(2048).optional().or(z.literal("")),
}).superRefine((data, context) => {
    if (data.scope === "resource" && !data.resourceUrl) {
        context.addIssue({
            code: "custom",
            path: ["resourceUrl"],
            message: "Resource URL is required for resource verification",
        })
    }
})

type CreateCaseInput = z.input<typeof createCaseSchema>

const caseStatuses = [
    "draft",
    "awaiting_payment",
    "queued",
    "in_review",
    "decided",
    "expired",
    "revoked",
    "superseded",
    "disputed",
    "cancelled",
] as const

const updateStatusSchema = z.object({
    caseId: z.string().trim().min(1),
    newStatus: z.enum(caseStatuses),
})

export async function createVerificationRequest(input: CreateCaseInput | FormData) {
    const session = await auth()
    if (!session?.user?.id) throw new Error("Unauthorized")

    let files: File[] = []
    let rawInput: CreateCaseInput
    if (input instanceof FormData) {
        rawInput = {
            subjectType: String(input.get("subjectType") ?? ""),
            subjectLabel: String(input.get("subjectLabel") ?? ""),
            scope: String(input.get("scope") ?? ""),
            resourceUrl: String(input.get("resourceUrl") ?? ""),
            claimType: String(input.get("claimType") ?? ""),
            claimStatement: String(input.get("claimStatement") ?? ""),
            evidenceUrl: String(input.get("evidenceUrl") ?? ""),
        } as CreateCaseInput
        files = input.getAll("files").filter((f): f is File => f instanceof File && f.size > 0)
    } else {
        rawInput = input
    }

    if (files.length > MAX_EVIDENCE_FILES) {
        throw new Error(`At most ${MAX_EVIDENCE_FILES} evidence files per submission`)
    }
    const totalBytes = files.reduce((sum, f) => sum + f.size, 0)
    if (totalBytes > MAX_TOTAL_BYTES) {
        throw new Error("Evidence files exceed the total size limit")
    }
    for (const file of files) {
        if (file.size > MAX_FILE_BYTES) {
            throw new Error(`File "${file.name}" exceeds the 25 MB limit`)
        }
    }

    // Hash file contents before opening the transaction: these are the true
    // content hashes that go into the Evidence Pack manifest.
    const uploads = await Promise.all(
        files.map(async (file) => {
            const data = Buffer.from(await file.arrayBuffer())
            return {
                file,
                data,
                sha256: sha256Hex(data),
                type: evidenceTypeFromMime(file.type || "application/octet-stream"),
            }
        }),
    )

    const formData = createCaseSchema.parse(rawInput)

    const verificationCase = await prisma.$transaction(async (tx) => {
        const subject = await tx.subject.create({
            data: {
                type: formData.subjectType,
                label: formData.subjectLabel,
            },
        })

        let resourceId: string | null = null
        let snapshotId: string | null = null

        if (formData.scope === "resource" && formData.resourceUrl) {
            const resource = await tx.resource.create({
                data: {
                    type: "page",
                    provider: "web",
                    externalId: formData.resourceUrl,
                    url: formData.resourceUrl,
                },
            })
            resourceId = resource.id

            const snapshot = await tx.resourceSnapshot.create({
                data: {
                    resourceId: resource.id,
                    snapshotType: "user_submitted",
                    snapshotData: JSON.stringify({ note: "Initial submission" }),
                },
            })
            snapshotId = snapshot.id
        }

        const claimTypeCode = `${formData.scope}.${formData.claimType}`
        const claimType = await tx.claimType.upsert({
            where: { code: claimTypeCode },
            update: {},
            create: {
                code: claimTypeCode,
                description: `Generic ${formData.claimType} claim`,
                scope: formData.scope,
            },
        })

        const claim = await tx.claim.create({
            data: {
                claimTypeId: claimType.id,
                subjectId: subject.id,
                resourceId,
                statement: formData.claimStatement,
            },
        })

        const evidencePack = await tx.evidencePack.create({
            data: {
                claimId: claim.id,
                resourceSnapshotId: snapshotId,
                storagePolicy: "private",
            },
        })

        const evidenceItems = []
        const manifestSources: string[] = []

        for (const upload of uploads) {
            const item = await tx.evidenceItem.create({
                data: {
                    evidencePackId: evidencePack.id,
                    type: upload.type,
                    sha256: upload.sha256,
                    sizeBytes: upload.data.byteLength,
                    metadataJson: JSON.stringify({
                        source: "user_upload",
                        fileName: upload.file.name,
                        mimeType: upload.file.type || "application/octet-stream",
                    }),
                },
            })
            const { storageUrl } = await saveEvidenceFile(
                evidencePack.id,
                item.id,
                upload.file.name,
                upload.data,
            )
            const updated = await tx.evidenceItem.update({
                where: { id: item.id },
                data: { storageUrl },
            })
            evidenceItems.push(updated)
            // Manifest is public-facing: reference the upload by name, never by storage path.
            manifestSources.push(`upload:${upload.file.name}`)
        }

        if (formData.evidenceUrl) {
            const item = await tx.evidenceItem.create({
                data: {
                    evidencePackId: evidencePack.id,
                    type: "archive",
                    storageUrl: formData.evidenceUrl,
                    // Hash of the reference, not of remote content: proves which link
                    // was submitted. Uploaded files above carry true content hashes.
                    sha256: sha256Hex(`url:${formData.evidenceUrl}`),
                    metadataJson: JSON.stringify({ source: "user_provided_url" }),
                },
            })
            evidenceItems.push(item)
            manifestSources.push(formData.evidenceUrl)
        }

        const { manifestJson, packHash } = buildEvidencePackManifest({
            claimId: claim.id,
            claimStatement: claim.statement,
            resourceSnapshotId: snapshotId,
            resourceSnapshotContentHash: null,
            items: evidenceItems.map((item, index) => ({
                id: item.id,
                type: item.type,
                sha256: item.sha256,
                sizeBytes: item.sizeBytes,
                source: manifestSources[index] ?? null,
            })),
            policyVersion: MVP_POLICY_VERSION,
            submissionCutoff: new Date(),
        })

        await tx.evidencePack.update({
            where: { id: evidencePack.id },
            data: { manifestJson, packHash },
        })

        return tx.verificationCase.create({
            data: {
                claimId: claim.id,
                evidencePackId: evidencePack.id,
                // With payments configured the case waits for checkout; the Polar
                // webhook moves it to "queued" once the order is paid.
                status: paymentsEnabled() ? "awaiting_payment" : "queued",
                pricingTierId: "mvp_standard",
                validFrom: new Date(),
                requesterId: session.user.id,
            },
        })
    })

    let checkoutUrl: string | null = null
    if (paymentsEnabled()) {
        try {
            const checkout = await createCaseCheckout({
                caseId: verificationCase.id,
                publicId: verificationCase.publicId,
                customerEmail: session.user.email,
            })
            checkoutUrl = checkout.url
        } catch (error) {
            // Case stays in awaiting_payment; the dashboard offers a retry.
            console.error("Failed to create Polar checkout", error)
        }
    }

    revalidatePath("/dashboard")
    revalidatePath("/admin/queue")
    return { success: true, caseId: verificationCase.id, checkoutUrl }
}

export async function startCaseCheckout(caseId: string) {
    const session = await auth()
    if (!session?.user?.id) return { success: false as const, error: "Unauthorized" }
    if (!paymentsEnabled()) return { success: false as const, error: "Payments are not enabled" }

    const verificationCase = await prisma.verificationCase.findUnique({
        where: { id: caseId },
        select: { id: true, publicId: true, status: true, requesterId: true },
    })
    if (!verificationCase || verificationCase.requesterId !== session.user.id) {
        return { success: false as const, error: "Not found" }
    }
    if (verificationCase.status !== "awaiting_payment") {
        return { success: false as const, error: "This case does not need payment" }
    }

    try {
        const checkout = await createCaseCheckout({
            caseId: verificationCase.id,
            publicId: verificationCase.publicId,
            customerEmail: session.user.email,
        })
        return { success: true as const, checkoutUrl: checkout.url }
    } catch (error) {
        console.error("Failed to create Polar checkout", error)
        return { success: false as const, error: "Could not start checkout, try again" }
    }
}

const decideCaseSchema = z.object({
    caseId: z.string().trim().min(1),
    verdict: z.enum(["pass", "fail", "uncertain"]),
    confidence: z.enum(["high", "medium", "low"]).default("medium"),
    summary: z.string().trim().max(2000).optional(),
})

type DecideCaseInput = z.input<typeof decideCaseSchema>

export async function decideCase(input: DecideCaseInput) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") {
        return { success: false, error: "Unauthorized" }
    }

    const parsed = decideCaseSchema.safeParse(input)
    if (!parsed.success) return { success: false, error: "Invalid decision input" }
    const { caseId, verdict, confidence, summary } = parsed.data

    try {
        await prisma.$transaction(async (tx) => {
            const verificationCase = await tx.verificationCase.findUniqueOrThrow({
                where: { id: caseId },
                include: { claim: { include: { claimType: true } }, evidencePack: true },
            })

            if (!["queued", "in_review"].includes(verificationCase.status)) {
                throw new Error(`Cannot decide a case in status "${verificationCase.status}"`)
            }

            const decidedAt = new Date()
            const validUntil = new Date(decidedAt)
            validUntil.setDate(validUntil.getDate() + verificationCase.claim.claimType.defaultValidityDays)

            await tx.caseDecision.create({
                data: {
                    caseId,
                    finalVerdict: verdict,
                    finalConfidence: confidence,
                    decidedAt,
                    rulesVersion: MVP_POLICY_VERSION,
                    explanationJson: JSON.stringify({
                        summary: summary ?? null,
                        decidedBy: session.user.id,
                    }),
                    decisionHash: computeDecisionHash({
                        casePublicId: verificationCase.publicId,
                        verdict,
                        confidence,
                        decidedAt,
                        rulesVersion: MVP_POLICY_VERSION,
                        packHash: verificationCase.evidencePack.packHash,
                    }),
                },
            })

            await tx.verificationCase.update({
                where: { id: caseId },
                data: {
                    status: "decided",
                    validFrom: decidedAt,
                    validUntil,
                    decisionSummary: summary ?? null,
                },
            })
        })

        revalidatePath("/admin/queue")
        revalidatePath("/dashboard")
        return { success: true }
    } catch (error) {
        console.error("Failed to decide case", error)
        return { success: false, error: "Failed to record decision" }
    }
}

export async function updateCaseStatus(caseId: string, newStatus: string) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") {
        return { success: false, error: "Unauthorized" }
    }

    const parsed = updateStatusSchema.safeParse({ caseId, newStatus })
    if (!parsed.success) return { success: false, error: "Invalid status update" }

    // A decision record is mandatory for "decided" — use decideCase instead.
    if (parsed.data.newStatus === "decided") {
        return { success: false, error: "Use decideCase to publish a decision" }
    }

    try {
        await prisma.verificationCase.update({
            where: { id: parsed.data.caseId },
            data: { status: parsed.data.newStatus },
        })

        revalidatePath("/admin/queue")
        revalidatePath("/dashboard")
        return { success: true }
    } catch (error) {
        console.error("Failed to update case status", error)
        return { success: false, error: "Failed to update" }
    }
}
