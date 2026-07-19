import { runAnchorBatch } from "@/lib/anchoring"
import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export const maxDuration = 60 // OTS calendar round-trips can be slow

// Builds one Merkle anchor batch from all unanchored decisions.
// Callable by an admin session or by a cron job with the shared secret.
export async function POST(request: Request) {
    const cronSecret = process.env.ANCHOR_CRON_SECRET
    const providedSecret = request.headers.get("x-anchor-secret")
    const cronAuthorized = Boolean(cronSecret && providedSecret === cronSecret)

    if (!cronAuthorized) {
        const session = await auth()
        if (session?.user?.role !== "ADMIN") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }
    }

    try {
        const result = await runAnchorBatch()
        return NextResponse.json(result)
    } catch (error) {
        console.error("Anchor batch failed", error)
        return NextResponse.json({ error: "Anchor batch failed" }, { status: 500 })
    }
}
