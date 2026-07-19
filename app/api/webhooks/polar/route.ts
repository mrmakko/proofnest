import { prisma } from "@/lib/prisma"
import { validateEvent, WebhookVerificationError } from "@polar-sh/sdk/webhooks"
import { revalidatePath } from "next/cache"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
    const secret = process.env.POLAR_WEBHOOK_SECRET
    if (!secret) {
        return NextResponse.json({ error: "Webhook not configured" }, { status: 503 })
    }

    const body = await request.text()
    const headers = Object.fromEntries(request.headers.entries())

    let event: ReturnType<typeof validateEvent>
    try {
        event = validateEvent(body, headers, secret)
    } catch (error) {
        if (error instanceof WebhookVerificationError) {
            return NextResponse.json({ error: "Invalid signature" }, { status: 403 })
        }
        throw error
    }

    if (event.type === "order.paid") {
        const order = event.data
        const caseId = typeof order.metadata?.caseId === "string" ? order.metadata.caseId : null
        if (!caseId) {
            console.error("Polar order.paid without caseId metadata", order.id)
            return NextResponse.json({ received: true })
        }

        await prisma.$transaction(async (tx) => {
            await tx.payment.upsert({
                where: { providerOrderId: order.id },
                update: { status: "paid" },
                create: {
                    caseId,
                    provider: "polar",
                    providerOrderId: order.id,
                    checkoutId: order.checkoutId ?? null,
                    amountCents: order.totalAmount,
                    currency: order.currency,
                    status: "paid",
                },
            })

            // Only advance the workflow from awaiting_payment; a replayed webhook
            // must not yank a case back that has moved on.
            await tx.verificationCase.updateMany({
                where: { id: caseId, status: "awaiting_payment" },
                data: { status: "queued" },
            })
        })

        revalidatePath("/dashboard")
        revalidatePath("/admin/queue")
    }

    if (event.type === "order.refunded") {
        await prisma.payment.updateMany({
            where: { providerOrderId: event.data.id },
            data: { status: "refunded" },
        })
    }

    return NextResponse.json({ received: true })
}
