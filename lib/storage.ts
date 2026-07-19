import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"

// Local-disk evidence storage for the MVP. storageUrl values are stored as
// "file:<packId>/<name>" so the DB never contains absolute machine paths and
// the backend can later move to object storage without a data migration.
const STORAGE_ROOT = process.env.EVIDENCE_STORAGE_DIR
    ?? path.join(process.cwd(), "storage", "evidence")

function sanitizeFileName(name: string): string {
    const base = path.basename(name).replace(/[^a-zA-Z0-9._-]+/g, "_")
    return base.slice(0, 120) || "file"
}

export async function saveEvidenceFile(
    packId: string,
    itemId: string,
    originalName: string,
    data: Buffer,
): Promise<{ storageUrl: string; fileName: string }> {
    const fileName = `${itemId}-${sanitizeFileName(originalName)}`
    const dir = path.join(STORAGE_ROOT, packId)
    await mkdir(dir, { recursive: true })
    await writeFile(path.join(dir, fileName), data)
    return { storageUrl: `file:${packId}/${fileName}`, fileName }
}

export async function readEvidenceFile(storageUrl: string): Promise<Buffer> {
    if (!storageUrl.startsWith("file:")) {
        throw new Error("Unsupported storage URL")
    }
    const relative = storageUrl.slice("file:".length)
    const resolved = path.resolve(STORAGE_ROOT, relative)
    // Guard against path traversal in stored values.
    if (!resolved.startsWith(path.resolve(STORAGE_ROOT) + path.sep)) {
        throw new Error("Invalid storage path")
    }
    return readFile(resolved)
}

export function evidenceTypeFromMime(mime: string): string {
    if (mime.startsWith("image/")) return "image"
    if (mime.startsWith("video/")) return "video"
    if (mime.startsWith("audio/")) return "audio"
    if (mime === "application/zip" || mime === "application/x-7z-compressed" || mime === "application/x-rar-compressed") return "archive"
    if (mime.startsWith("text/")) return "text"
    return "document"
}
