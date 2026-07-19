import { canonicalize, sha256Hex } from "@/lib/evidence"
import { buildMerkleTree } from "@/lib/merkle"
import { prisma } from "@/lib/prisma"

// Canonical decision record, format "proofnest-decision/v1". Everything in it
// is public-page data, so anyone can recompute the hash without our database.
export function computeDecisionHash(input: {
    casePublicId: string
    verdict: string
    confidence: string | null
    decidedAt: Date
    rulesVersion: string | null
    packHash: string | null
}): string {
    return sha256Hex(
        canonicalize({
            version: "proofnest-decision/v1",
            casePublicId: input.casePublicId,
            verdict: input.verdict,
            confidence: input.confidence,
            decidedAt: input.decidedAt.toISOString(),
            rulesVersion: input.rulesVersion,
            packHash: input.packHash,
        }),
    )
}

async function stampWithOpenTimestamps(rootHex: string): Promise<string> {
    // Lazy import: the library is CommonJS-only with a broken "main" field.
    const OpenTimestamps = (await import("opentimestamps")).default
    const detached = OpenTimestamps.DetachedTimestampFile.fromHash(
        new OpenTimestamps.Ops.OpSHA256(),
        Buffer.from(rootHex, "hex"),
    )
    await OpenTimestamps.stamp(detached)
    return Buffer.from(detached.serializeToBytes()).toString("base64")
}

export async function runAnchorBatch(): Promise<
    | { anchored: 0; reason: string }
    | { anchored: number; batchId: string; merkleRoot: string; provider: string }
> {
    // Backfill decision hashes for any decision created before hashing existed.
    const withoutHash = await prisma.caseDecision.findMany({
        where: { decisionHash: null },
        include: { case: { include: { evidencePack: true } } },
    })
    for (const decision of withoutHash) {
        await prisma.caseDecision.update({
            where: { id: decision.id },
            data: {
                decisionHash: computeDecisionHash({
                    casePublicId: decision.case.publicId,
                    verdict: decision.finalVerdict,
                    confidence: decision.finalConfidence,
                    decidedAt: decision.decidedAt,
                    rulesVersion: decision.rulesVersion,
                    packHash: decision.case.evidencePack.packHash,
                }),
            },
        })
    }

    const pending = await prisma.caseDecision.findMany({
        where: { anchorBatchId: null, decisionHash: { not: null } },
        orderBy: { decidedAt: "asc" },
    })
    if (pending.length === 0) return { anchored: 0, reason: "No unanchored decisions" }

    const leaves = pending.map((d) => d.decisionHash as string)
    const { root, proofs } = buildMerkleTree(leaves)

    // Submit to the OpenTimestamps calendar network BEFORE recording the batch,
    // so a failed submission leaves the decisions unanchored for the next run.
    const otsProofBase64 = await stampWithOpenTimestamps(root)

    const batch = await prisma.$transaction(async (tx) => {
        const created = await tx.anchorBatch.create({
            data: {
                merkleRoot: root,
                itemCount: pending.length,
                provider: "opentimestamps",
                status: "submitted",
                otsProofBase64,
                anchoredAt: new Date(),
            },
        })
        for (let i = 0; i < pending.length; i++) {
            await tx.caseDecision.update({
                where: { id: pending[i].id },
                data: {
                    anchorBatchId: created.id,
                    merkleProofJson: JSON.stringify(proofs[i]),
                },
            })
        }
        return created
    })

    return {
        anchored: pending.length,
        batchId: batch.id,
        merkleRoot: root,
        provider: "opentimestamps",
    }
}
