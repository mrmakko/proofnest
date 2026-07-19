import { createHash } from "node:crypto"

export function sha256Hex(input: string | Buffer): string {
    return createHash("sha256").update(input).digest("hex")
}

export type ManifestEvidenceItem = {
    id: string
    type: string
    sha256: string | null
    sizeBytes: number | null
    source: string | null
}

export type EvidencePackManifest = {
    version: "proofnest-manifest/v1"
    claimId: string
    claimStatement: string
    resourceSnapshotId: string | null
    resourceSnapshotContentHash: string | null
    items: ManifestEvidenceItem[]
    submissionCutoff: string
    policyVersion: string
}

// Canonical JSON: stable key order so the hash is reproducible from the stored manifest.
export function canonicalize(value: unknown): string {
    if (value === null || typeof value !== "object") return JSON.stringify(value)
    if (Array.isArray(value)) return `[${value.map(canonicalize).join(",")}]`
    const entries = Object.entries(value as Record<string, unknown>)
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([k, v]) => `${JSON.stringify(k)}:${canonicalize(v)}`)
    return `{${entries.join(",")}}`
}

export function buildEvidencePackManifest(input: {
    claimId: string
    claimStatement: string
    resourceSnapshotId: string | null
    resourceSnapshotContentHash: string | null
    items: ManifestEvidenceItem[]
    policyVersion: string
    submissionCutoff: Date
}): { manifest: EvidencePackManifest; manifestJson: string; packHash: string } {
    const manifest: EvidencePackManifest = {
        version: "proofnest-manifest/v1",
        claimId: input.claimId,
        claimStatement: input.claimStatement,
        resourceSnapshotId: input.resourceSnapshotId,
        resourceSnapshotContentHash: input.resourceSnapshotContentHash,
        items: input.items,
        submissionCutoff: input.submissionCutoff.toISOString(),
        policyVersion: input.policyVersion,
    }
    const manifestJson = canonicalize(manifest)
    return { manifest, manifestJson, packHash: sha256Hex(manifestJson) }
}
