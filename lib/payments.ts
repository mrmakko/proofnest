import { Polar } from "@polar-sh/sdk"

// Polar is the merchant of record for the MVP. When the env vars are absent
// (local dev without keys), submissions fall back to the free beta flow:
// cases go straight to "queued" and no checkout happens.
export function paymentsEnabled(): boolean {
    return Boolean(process.env.POLAR_ACCESS_TOKEN && process.env.POLAR_PRODUCT_ID)
}

export function polarClient(): Polar {
    return new Polar({
        accessToken: process.env.POLAR_ACCESS_TOKEN!,
        server: process.env.POLAR_SERVER === "production" ? "production" : "sandbox",
    })
}

function appUrl(): string {
    return process.env.APP_URL ?? process.env.AUTH_URL ?? "http://localhost:3000"
}

export async function createCaseCheckout(input: {
    caseId: string
    publicId: string
    customerEmail?: string | null
}): Promise<{ checkoutId: string; url: string }> {
    const polar = polarClient()
    const base = {
        products: [process.env.POLAR_PRODUCT_ID!],
        successUrl: `${appUrl()}/dashboard?paid=${input.publicId}`,
        metadata: { caseId: input.caseId },
    }
    try {
        const checkout = await polar.checkouts.create({
            ...base,
            ...(input.customerEmail ? { customerEmail: input.customerEmail } : {}),
        })
        return { checkoutId: checkout.id, url: checkout.url }
    } catch (error) {
        // Polar rejects reserved-TLD emails (e.g. dev accounts on .local) with 422.
        // The checkout page collects the email itself, so retry without prefilling.
        if (input.customerEmail && error instanceof Error && "statusCode" in error && error.statusCode === 422) {
            const checkout = await polar.checkouts.create(base)
            return { checkoutId: checkout.id, url: checkout.url }
        }
        throw error
    }
}
