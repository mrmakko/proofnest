import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { readEvidenceFile } from "@/lib/storage"
import { NextResponse } from "next/server"

// Private evidence download: admins (reviewers) and the case requester only.
export async function GET(
    _request: Request,
    { params }: { params: Promise<{ itemId: string }> },
) {
    const session = await auth()
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { itemId } = await params
    const item = await prisma.evidenceItem.findUnique({
        where: { id: itemId },
        include: {
            evidencePack: {
                include: { verificationCases: { select: { requesterId: true } } },
            },
        },
    })

    if (!item?.storageUrl?.startsWith("file:")) {
        return NextResponse.json({ error: "Not found" }, { status: 404 })
    }

    const isAdmin = session.user.role === "ADMIN"
    const isOwner = item.evidencePack.verificationCases.some(
        (c) => c.requesterId === session.user.id,
    )
    if (!isAdmin && !isOwner) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    let data: Buffer
    try {
        data = await readEvidenceFile(item.storageUrl)
    } catch {
        return NextResponse.json({ error: "File unavailable" }, { status: 404 })
    }

    const metadata = item.metadataJson ? JSON.parse(item.metadataJson) : {}
    const fileName: string = metadata.fileName ?? `evidence-${item.id}`
    const mimeType: string = metadata.mimeType ?? "application/octet-stream"

    return new NextResponse(new Uint8Array(data), {
        headers: {
            "Content-Type": mimeType,
            "Content-Length": String(data.byteLength),
            "Content-Disposition": `attachment; filename="${fileName.replace(/"/g, "")}"`,
            "Cache-Control": "private, no-store",
        },
    })
}
