"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"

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
    "cancelled",
] as const

const updateStatusSchema = z.object({
    caseId: z.string().trim().min(1),
    newStatus: z.enum(caseStatuses),
})

export async function createVerificationRequest(input: CreateCaseInput) {
    const session = await auth()
    if (!session?.user?.id) throw new Error("Unauthorized")

    const formData = createCaseSchema.parse(input)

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

        if (formData.evidenceUrl) {
            await tx.evidenceItem.create({
                data: {
                    evidencePackId: evidencePack.id,
                    type: "archive",
                    storageUrl: formData.evidenceUrl,
                    metadataJson: JSON.stringify({ source: "user_provided_url" }),
                },
            })
        }

        return tx.verificationCase.create({
            data: {
                claimId: claim.id,
                evidencePackId: evidencePack.id,
                status: "queued",
                pricingTierId: "mvp_standard",
                validFrom: new Date(),
                requesterId: session.user.id,
            },
        })
    })

    revalidatePath("/dashboard")
    revalidatePath("/admin/queue")
    return { success: true, caseId: verificationCase.id }
}

export async function updateCaseStatus(caseId: string, newStatus: string) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") {
        return { success: false, error: "Unauthorized" }
    }

    const parsed = updateStatusSchema.safeParse({ caseId, newStatus })
    if (!parsed.success) return { success: false, error: "Invalid status update" }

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
