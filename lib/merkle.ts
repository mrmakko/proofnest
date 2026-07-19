import { createHash } from "node:crypto"

// Merkle tree over hex-encoded SHA-256 leaves, format "proofnest-anchor/v1".
// Pairing: parent = sha256(left_bytes || right_bytes). An odd node at the end
// of a level is promoted to the next level unchanged. The proof lists sibling
// hashes bottom-up with the side the sibling sits on.

export type MerkleProofStep = { side: "left" | "right"; hash: string }

function hashPair(leftHex: string, rightHex: string): string {
    return createHash("sha256")
        .update(Buffer.concat([Buffer.from(leftHex, "hex"), Buffer.from(rightHex, "hex")]))
        .digest("hex")
}

export function buildMerkleTree(leaves: string[]): {
    root: string
    proofs: MerkleProofStep[][]
} {
    if (leaves.length === 0) throw new Error("Cannot build a Merkle tree with no leaves")

    const proofs: MerkleProofStep[][] = leaves.map(() => [])
    // Track which tree node each original leaf currently sits under.
    let level = leaves.slice()
    let leafPositions = leaves.map((_, index) => index)

    while (level.length > 1) {
        const nextLevel: string[] = []
        for (let i = 0; i < level.length; i += 2) {
            if (i + 1 === level.length) {
                nextLevel.push(level[i]) // odd node promoted
            } else {
                nextLevel.push(hashPair(level[i], level[i + 1]))
            }
        }
        leafPositions = leafPositions.map((pos, leafIndex) => {
            const sibling = pos % 2 === 0 ? pos + 1 : pos - 1
            if (sibling < level.length) {
                proofs[leafIndex].push({
                    side: sibling < pos ? "left" : "right",
                    hash: level[sibling],
                })
            }
            return Math.floor(pos / 2)
        })
        level = nextLevel
    }

    return { root: level[0], proofs }
}

export function verifyMerkleProof(leaf: string, proof: MerkleProofStep[], root: string): boolean {
    let current = leaf
    for (const step of proof) {
        current = step.side === "left" ? hashPair(step.hash, current) : hashPair(current, step.hash)
    }
    return current === root
}
