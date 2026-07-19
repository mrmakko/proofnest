"use client"

import { useRef, useState } from "react"
import { CheckCircle, Download, FileSearch, Link2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

type KnownHash = { label: string; sha256: string }
type MerkleProofStep = { side: "left" | "right"; hash: string }

async function sha256Hex(file: File): Promise<string> {
    const buffer = await file.arrayBuffer()
    const digest = await crypto.subtle.digest("SHA-256", buffer)
    return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
}

export function HashCheck({ knownHashes }: { knownHashes: KnownHash[] }) {
    const inputRef = useRef<HTMLInputElement>(null)
    const [result, setResult] = useState<
        | { state: "idle" }
        | { state: "checking"; name: string }
        | { state: "match"; name: string; label: string; hash: string }
        | { state: "no-match"; name: string; hash: string }
    >({ state: "idle" })

    async function handleFile(file: File) {
        setResult({ state: "checking", name: file.name })
        const hash = await sha256Hex(file)
        const match = knownHashes.find((k) => k.sha256.toLowerCase() === hash)
        if (match) {
            setResult({ state: "match", name: file.name, label: match.label, hash })
        } else {
            setResult({ state: "no-match", name: file.name, hash })
        }
    }

    return (
        <div className="space-y-4">
            <input
                ref={inputRef}
                type="file"
                className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) void handleFile(file)
                }}
            />
            <Button variant="outline" onClick={() => inputRef.current?.click()}>
                <FileSearch className="mr-2 h-4 w-4" />
                Check a file against this record
            </Button>
            <p className="text-xs text-muted-foreground">
                The file is hashed locally in your browser and never uploaded.
            </p>

            {result.state === "checking" && (
                <p className="text-sm text-muted-foreground">Hashing {result.name}…</p>
            )}
            {result.state === "match" && (
                <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm dark:border-green-900 dark:bg-green-950">
                    <p className="flex items-center gap-2 font-semibold text-green-800 dark:text-green-300">
                        <CheckCircle className="h-4 w-4" /> Hash match
                    </p>
                    <p className="mt-1 text-green-800/80 dark:text-green-300/80">
                        {result.name} matches the recorded hash for: {result.label}.
                    </p>
                    <p className="mt-2 break-all font-mono text-xs text-green-800/60 dark:text-green-300/60">{result.hash}</p>
                </div>
            )}
            {result.state === "no-match" && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm dark:border-red-900 dark:bg-red-950">
                    <p className="flex items-center gap-2 font-semibold text-red-800 dark:text-red-300">
                        <XCircle className="h-4 w-4" /> No match
                    </p>
                    <p className="mt-1 text-red-800/80 dark:text-red-300/80">
                        {result.name} does not match any hash in this verification record. The file differs from what was
                        reviewed, or it was not part of the evidence package.
                    </p>
                    <p className="mt-2 break-all font-mono text-xs text-red-800/60 dark:text-red-300/60">{result.hash}</p>
                </div>
            )}
        </div>
    )
}

function hexToBytes(hex: string): Uint8Array {
    const bytes = new Uint8Array(hex.length / 2)
    for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16)
    return bytes
}

function bytesToHex(bytes: ArrayBuffer): string {
    return Array.from(new Uint8Array(bytes))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
}

export function MerkleProofCheck({
    decisionHash,
    proof,
    merkleRoot,
}: {
    decisionHash: string
    proof: MerkleProofStep[]
    merkleRoot: string
}) {
    const [result, setResult] = useState<"idle" | "checking" | "valid" | "invalid">("idle")

    async function verify() {
        setResult("checking")
        let current = decisionHash
        for (const step of proof) {
            const pair =
                step.side === "left"
                    ? [hexToBytes(step.hash), hexToBytes(current)]
                    : [hexToBytes(current), hexToBytes(step.hash)]
            const concat = new Uint8Array(pair[0].length + pair[1].length)
            concat.set(pair[0], 0)
            concat.set(pair[1], pair[0].length)
            current = bytesToHex(await crypto.subtle.digest("SHA-256", concat))
        }
        setResult(current === merkleRoot ? "valid" : "invalid")
    }

    return (
        <div className="space-y-3">
            <Button variant="outline" onClick={() => void verify()}>
                <Link2 className="mr-2 h-4 w-4" />
                Verify Merkle inclusion proof
            </Button>
            <p className="text-xs text-muted-foreground">
                Recomputes the batch root from this decision hash and its inclusion proof, locally in your browser.
            </p>
            {result === "checking" && <p className="text-sm text-muted-foreground">Recomputing root…</p>}
            {result === "valid" && (
                <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm dark:border-green-900 dark:bg-green-950">
                    <p className="flex items-center gap-2 font-semibold text-green-800 dark:text-green-300">
                        <CheckCircle className="h-4 w-4" /> Proof valid
                    </p>
                    <p className="mt-1 text-green-800/80 dark:text-green-300/80">
                        The decision hash is included in the anchored batch root. The decision existed at anchoring time
                        and has not been altered since.
                    </p>
                </div>
            )}
            {result === "invalid" && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm dark:border-red-900 dark:bg-red-950">
                    <p className="flex items-center gap-2 font-semibold text-red-800 dark:text-red-300">
                        <XCircle className="h-4 w-4" /> Proof invalid
                    </p>
                    <p className="mt-1 text-red-800/80 dark:text-red-300/80">
                        The recomputed root does not match the recorded batch root.
                    </p>
                </div>
            )}
        </div>
    )
}

export function ProofBundleDownload({ bundle, publicId }: { bundle: unknown; publicId: string }) {
    function download() {
        const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `proofnest-bundle-${publicId}.json`
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <Button variant="outline" onClick={download}>
            <Download className="mr-2 h-4 w-4" />
            Download proof bundle (JSON)
        </Button>
    )
}
