import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import QRCode from "qrcode"
import {
    ShieldCheck,
    CheckCircle,
    XCircle,
    HelpCircle,
    Clock,
    User,
    Link2,
    FileText,
    Scale,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { prisma } from "@/lib/prisma"
import { HashCheck, MerkleProofCheck, ProofBundleDownload } from "./verify-tools"

const SITE_URL = "https://proofnest.org"

type VerificationView = {
    publicId: string
    status: "verified" | "rejected" | "inconclusive" | "expired" | "revoked" | "superseded" | "disputed"
    claimStatement: string
    claimType: string
    subject: { label: string; type: string }
    resource?: { url: string; provider: string; type: string }
    requester: string
    reviewer: string
    policyVersion: string
    decidedAt: string
    validUntil?: string
    scope: string
    limitations: string[]
    evidenceItems: { label: string; type: string; sha256: string }[]
    packHash?: string
    decisionHash?: string
    anchor?: {
        network: string
        anchoredAt: string
        merkleRoot?: string
        merkleProof?: { side: "left" | "right"; hash: string }[]
        itemCount?: number
    }
    isExample?: boolean
}

const exampleVerification: VerificationView = {
    publicId: "example",
    status: "verified",
    claimStatement:
        "The applicant materially manufactures the ceramic tableware shown in the referenced marketplace listing.",
    claimType: "Seller Manufactures the Referenced Product",
    subject: { label: "Aurora Ceramics Studio", type: "account" },
    resource: {
        url: "https://www.etsy.com/listing/000000000/handmade-stoneware-dinner-set",
        provider: "etsy",
        type: "listing",
    },
    requester: "Aurora Ceramics Studio",
    reviewer: "Proofnest Review Team",
    policyVersion: "seller-manufactures/v1",
    decidedAt: "2026-07-01T09:30:00Z",
    validUntil: "2027-01-01T09:30:00Z",
    scope:
        "This decision covers the named seller account, the referenced listing, and the manufacturing process shown in the submitted evidence, as reviewed on the decision date.",
    limitations: [
        "The decision is based solely on the evidence submitted by the applicant.",
        "It does not certify product quality, safety, or fitness for any purpose.",
        "It does not extend to other listings, products, or sales channels of the seller.",
        "It expires on the stated date unless renewed with fresh evidence.",
    ],
    evidenceItems: [
        {
            label: "Listing snapshot (2026-06-24)",
            type: "snapshot",
            sha256: "6f1ed002ab5595859014ebf0951522d9a1e2b1f8f7d1b2ce8a5a61f2a9c0f4d3",
        },
        {
            label: "Workshop photographs (7 files, archive)",
            type: "archive",
            sha256: "9b74c9897bac770ffc029102a200c5de1cbd4f9d0e3e2e6bcaf834e1a815e5b1",
        },
        {
            label: "Production video, wheel throwing and glazing",
            type: "video",
            sha256: "3a7bd3e2360a3d29eea436fcfb7e44c735d117c42d1c1835420b6b9942dd4f1b",
        },
        {
            label: "Raw material invoices (redacted)",
            type: "document",
            sha256: "c1dfd96eea8cc2b62785275bca38ac261256e278c0ded7c1e9a5c8b6bf1d4f80",
        },
        {
            label: "Account control confirmation",
            type: "text",
            sha256: "e3b98a4da31a127d4bde6e43033f66ba274cab0eb7eb1c70ec41402bf6273dd8",
        },
    ],
    packHash: "d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35",
    decisionHash: "4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce",
    anchor: {
        network: "OpenTimestamps / Bitcoin (batched Merkle anchor)",
        anchoredAt: "2026-07-01T12:00:00Z",
        merkleRoot: "aa1cf3a5f80b1a6dbe8a3743e14f0e2c9c6ff7912a83b0b76c9a3f2f5cf6bb0d",
        itemCount: 128,
    },
    isExample: true,
}

async function loadVerification(publicId: string): Promise<VerificationView | null> {
    if (publicId === "example") return exampleVerification

    const verificationCase = await prisma.verificationCase.findUnique({
        where: { publicId },
        include: {
            claim: { include: { subject: true, resource: true, claimType: true } },
            evidencePack: { include: { items: true } },
            caseDecisions: {
                orderBy: { decidedAt: "desc" },
                take: 1,
                include: { anchorBatch: true },
            },
        },
    })
    const publiclyVisible = ["decided", "expired", "revoked", "superseded", "disputed"]
    if (!verificationCase || !publiclyVisible.includes(verificationCase.status)) return null

    const decision = verificationCase.caseDecisions[0]
    const lifecycleStatuses = ["expired", "revoked", "superseded", "disputed"] as const
    const lifecycle = lifecycleStatuses.find((s) => s === verificationCase.status)
    const status: VerificationView["status"] =
        lifecycle ??
        (decision?.finalVerdict === "pass"
            ? "verified"
            : decision?.finalVerdict === "fail"
              ? "rejected"
              : "inconclusive")

    return {
        publicId,
        status,
        claimStatement: verificationCase.claim.statement,
        claimType: verificationCase.claim.claimType.description,
        subject: {
            label: verificationCase.claim.subject.label,
            type: verificationCase.claim.subject.type,
        },
        resource: verificationCase.claim.resource
            ? {
                  url: verificationCase.claim.resource.url,
                  provider: verificationCase.claim.resource.provider,
                  type: verificationCase.claim.resource.type,
              }
            : undefined,
        requester: verificationCase.claim.subject.label,
        reviewer: "Proofnest Review Team",
        policyVersion: decision?.rulesVersion ?? "v0",
        decidedAt: (decision?.decidedAt ?? verificationCase.updatedAt).toISOString(),
        validUntil: verificationCase.validUntil?.toISOString(),
        scope: verificationCase.decisionSummary ?? "See the claim statement and limitations below.",
        limitations: [
            "The decision is based solely on the evidence submitted by the applicant.",
            "It is limited to the stated claim, subject, and resource.",
            "It expires on the stated date unless renewed with fresh evidence.",
        ],
        evidenceItems: verificationCase.evidencePack.items
            .filter((item) => item.sha256)
            .map((item, index) => ({
                label: `Evidence item ${index + 1}`,
                type: item.type,
                sha256: item.sha256 as string,
            })),
        packHash: verificationCase.evidencePack.packHash ?? undefined,
        decisionHash: decision?.decisionHash ?? undefined,
        anchor:
            decision?.anchorBatch != null
                ? {
                      network: "OpenTimestamps / Bitcoin (batched Merkle anchor)",
                      anchoredAt: (decision.anchorBatch.anchoredAt ?? decision.anchorBatch.createdAt).toISOString(),
                      merkleRoot: decision.anchorBatch.merkleRoot,
                      merkleProof: decision.merkleProofJson ? JSON.parse(decision.merkleProofJson) : undefined,
                      itemCount: decision.anchorBatch.itemCount,
                  }
                : undefined,
    }
}

const statusConfig = {
    verified: { label: "Verified", className: "bg-green-100 text-green-800", Icon: CheckCircle },
    rejected: { label: "Rejected", className: "bg-red-100 text-red-800", Icon: XCircle },
    inconclusive: { label: "Inconclusive", className: "bg-slate-100 text-slate-800", Icon: HelpCircle },
    expired: { label: "Expired", className: "bg-orange-100 text-orange-800", Icon: Clock },
    revoked: { label: "Revoked", className: "bg-red-100 text-red-800", Icon: XCircle },
    superseded: { label: "Superseded", className: "bg-orange-100 text-orange-800", Icon: Clock },
    disputed: { label: "Disputed", className: "bg-orange-100 text-orange-800", Icon: HelpCircle },
} as const

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ publicId: string }>
}): Promise<Metadata> {
    const { publicId } = await params
    const verification = await loadVerification(publicId)
    if (!verification) return { title: "Verification not found - Proofnest" }
    return {
        title: `${statusConfig[verification.status].label}: ${verification.subject.label} - Proofnest`,
        description: verification.claimStatement,
        robots: verification.isExample ? undefined : { index: false },
    }
}

export default async function VerificationPage({
    params,
}: {
    params: Promise<{ publicId: string }>
}) {
    const { publicId } = await params
    const verification = await loadVerification(publicId)
    if (!verification) notFound()

    const pageUrl = `${SITE_URL}/v/${verification.publicId}`
    const qrDataUrl = await QRCode.toDataURL(pageUrl, { margin: 1, width: 160 })
    const { label: statusLabel, className: statusClass, Icon: StatusIcon } = statusConfig[verification.status]

    const knownHashes = [
        ...(verification.packHash ? [{ label: "Evidence Pack manifest", sha256: verification.packHash }] : []),
        ...verification.evidenceItems.map((item) => ({ label: item.label, sha256: item.sha256 })),
    ]

    const proofBundle = {
        format: "proofnest-bundle/v1",
        verificationUrl: pageUrl,
        status: verification.status,
        claim: verification.claimStatement,
        claimType: verification.claimType,
        subject: verification.subject,
        resource: verification.resource ?? null,
        reviewer: verification.reviewer,
        policyVersion: verification.policyVersion,
        decidedAt: verification.decidedAt,
        validUntil: verification.validUntil ?? null,
        scope: verification.scope,
        limitations: verification.limitations,
        evidence: verification.evidenceItems,
        evidencePackHash: verification.packHash ?? null,
        decisionHash: verification.decisionHash ?? null,
        anchor: verification.anchor ?? null,
        verificationInstructions:
            "Compute the SHA-256 hash of any evidence file you hold and compare it with the hashes in this bundle. A matching hash proves the file is byte-identical to what was reviewed. If an anchor is present, recompute the batch root from decisionHash and anchor.merkleProof (hash pairs bottom-up: sha256(left || right) over raw bytes) and compare it with anchor.merkleRoot; the root is timestamped via OpenTimestamps.",
    }

    return (
        <div className="flex min-h-screen flex-col bg-background">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container mx-auto flex h-14 items-center">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <ShieldCheck className="h-6 w-6" />
                        <span className="hidden font-bold sm:inline-block">Proofnest</span>
                    </Link>
                    <div className="flex flex-1 items-center justify-end space-x-2">
                        <Link href="/new">
                            <Button size="sm">Start Verification</Button>
                        </Link>
                    </div>
                </div>
            </header>

            <main className="flex-1">
                <div className="container mx-auto max-w-[64rem] space-y-8 py-8 md:py-12">
                    {verification.isExample && (
                        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-200">
                            This is an example verification page with illustrative data. It shows what a completed
                            Proofnest verification looks like.
                        </div>
                    )}

                    {/* Status + claim */}
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-3">
                            <Badge variant="outline" className={`${statusClass} border-0 px-3 py-1 text-sm`}>
                                <StatusIcon className="mr-1.5 h-4 w-4" />
                                {statusLabel}
                            </Badge>
                            {verification.validUntil && (
                                <span className="text-sm text-muted-foreground">
                                    Valid until {formatDate(verification.validUntil)}
                                </span>
                            )}
                            <span className="ml-auto font-mono text-xs text-muted-foreground">
                                ID: {verification.publicId}
                            </span>
                        </div>
                        <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                            {verification.claimStatement}
                        </h1>
                        <p className="text-muted-foreground">
                            Claim type: <span className="font-medium text-foreground">{verification.claimType}</span>
                        </p>
                    </div>

                    {/* Key facts */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <User className="mb-2 h-8 w-8 text-primary" />
                                <CardTitle className="text-lg">Subject</CardTitle>
                                <CardDescription>
                                    <span className="font-medium text-foreground">{verification.subject.label}</span>
                                    <span className="ml-2 capitalize">({verification.subject.type})</span>
                                    <br />
                                    Applicant: {verification.requester}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                        <Card>
                            <CardHeader>
                                <Link2 className="mb-2 h-8 w-8 text-primary" />
                                <CardTitle className="text-lg">Referenced Resource</CardTitle>
                                <CardDescription className="break-all">
                                    {verification.resource ? (
                                        <>
                                            <span className="capitalize">
                                                {verification.resource.provider} {verification.resource.type}
                                            </span>
                                            <br />
                                            <a
                                                href={verification.resource.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="underline underline-offset-4 hover:text-foreground"
                                            >
                                                {verification.resource.url}
                                            </a>
                                        </>
                                    ) : (
                                        "No external resource referenced."
                                    )}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                        <Card>
                            <CardHeader>
                                <ShieldCheck className="mb-2 h-8 w-8 text-primary" />
                                <CardTitle className="text-lg">Review</CardTitle>
                                <CardDescription>
                                    Reviewed by <span className="font-medium text-foreground">{verification.reviewer}</span>
                                    <br />
                                    Policy: <span className="font-mono text-xs">{verification.policyVersion}</span>
                                    <br />
                                    Decision date: {formatDate(verification.decidedAt)}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                        <Card>
                            <CardHeader>
                                <Scale className="mb-2 h-8 w-8 text-primary" />
                                <CardTitle className="text-lg">Scope</CardTitle>
                                <CardDescription>{verification.scope}</CardDescription>
                            </CardHeader>
                        </Card>
                    </div>

                    {/* Limitations */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Limitations of this decision</CardTitle>
                            <CardDescription>
                                A Proofnest verification is a scoped decision, not a claim of absolute truth.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                                {verification.limitations.map((limitation) => (
                                    <li key={limitation}>{limitation}</li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Evidence reviewed */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Evidence reviewed</CardTitle>
                            <CardDescription>
                                Private files stay private. Only categories and cryptographic hashes are published.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {verification.evidenceItems.map((item) => (
                                    <li key={item.sha256} className="flex flex-col gap-1 text-sm">
                                        <span className="flex items-center gap-2 font-medium">
                                            <FileText className="h-4 w-4 text-primary" />
                                            {item.label}
                                            <Badge variant="outline" className="ml-1 capitalize">
                                                {item.type}
                                            </Badge>
                                        </span>
                                        <span className="break-all pl-6 font-mono text-xs text-muted-foreground">
                                            sha256: {item.sha256}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Cryptographic record */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Cryptographic record</CardTitle>
                            <CardDescription>
                                These values bind the decision to the exact evidence package that was reviewed.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                            <dl className="space-y-3 text-sm">
                                {verification.packHash && (
                                    <div>
                                        <dt className="font-medium">Evidence Pack hash</dt>
                                        <dd className="break-all font-mono text-xs text-muted-foreground">
                                            {verification.packHash}
                                        </dd>
                                    </div>
                                )}
                                {verification.decisionHash && (
                                    <div>
                                        <dt className="font-medium">Decision hash</dt>
                                        <dd className="break-all font-mono text-xs text-muted-foreground">
                                            {verification.decisionHash}
                                        </dd>
                                    </div>
                                )}
                                <div>
                                    <dt className="font-medium">Blockchain anchor</dt>
                                    <dd className="text-muted-foreground">
                                        {verification.anchor
                                            ? `${verification.anchor.network} — anchored ${formatDate(verification.anchor.anchoredAt)}`
                                            : "Pending inclusion in the next anchor batch."}
                                    </dd>
                                    {verification.anchor?.merkleRoot && (
                                        <dd className="mt-1 break-all font-mono text-xs text-muted-foreground">
                                            Batch root: {verification.anchor.merkleRoot}
                                            {verification.anchor.itemCount
                                                ? ` (${verification.anchor.itemCount} decision${verification.anchor.itemCount === 1 ? "" : "s"})`
                                                : null}
                                        </dd>
                                    )}
                                </div>
                            </dl>
                            <div className="flex flex-col items-center gap-2">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={qrDataUrl} alt={`QR code linking to ${pageUrl}`} className="h-40 w-40 rounded-lg border" />
                                <span className="font-mono text-xs text-muted-foreground">{pageUrl.replace("https://", "")}</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Independent verification */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Verify independently</CardTitle>
                            <CardDescription>
                                You do not need to trust Proofnest. Check the record yourself — no account required.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <HashCheck knownHashes={knownHashes} />
                            {verification.decisionHash &&
                                verification.anchor?.merkleRoot &&
                                verification.anchor.merkleProof && (
                                    <>
                                        <Separator />
                                        <MerkleProofCheck
                                            decisionHash={verification.decisionHash}
                                            proof={verification.anchor.merkleProof}
                                            merkleRoot={verification.anchor.merkleRoot}
                                        />
                                    </>
                                )}
                            <Separator />
                            <div className="space-y-2">
                                <ProofBundleDownload bundle={proofBundle} publicId={verification.publicId} />
                                <p className="text-xs text-muted-foreground">
                                    The bundle contains all public metadata, hashes, and verification instructions, and
                                    remains checkable even without access to Proofnest.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>

            <footer className="py-6 md:px-8 md:py-0">
                <div className="container flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
                    <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        Built by <span className="font-bold">Proofnest Team</span>.
                    </p>
                    <p className="max-w-[36rem] text-center text-xs leading-5 text-muted-foreground md:text-right">
                        A Proofnest verification records the result of a defined review process based on the evidence
                        available at the stated time. It does not replace legal, regulatory, or professional advice.
                    </p>
                </div>
            </footer>
        </div>
    )
}
