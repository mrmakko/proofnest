import { expect, test, type Page } from "@playwright/test"

const client = {
    email: "client@proofnest.local",
    password: "client123",
}

const admin = {
    email: "admin@proofnest.local",
    password: "admin123",
}

async function signIn(page: Page, credentials: typeof client) {
    await page.goto("/auth/login")
    await page.getByLabel("Email").fill(credentials.email)
    await page.getByLabel("Password").fill(credentials.password)
    await page.getByRole("button", { name: "Sign in" }).click()
    await expect(page).toHaveURL(/\/dashboard$/)
}

test("client submission can be reviewed by an admin", async ({ page, context }) => {
    const subject = `E2E account ${Date.now()}`

    await test.step("anonymous users are redirected from protected routes", async () => {
        await context.clearCookies()
        await page.goto("/dashboard")
        await expect(page).toHaveURL(/\/auth\/login/)
        await expect(page.getByRole("heading", { name: "Sign in to Proofnest" })).toBeVisible()
    })

    await test.step("client signs in and submits an ownership verification", async () => {
        await signIn(page, client)
        await page.getByRole("link", { name: "New Verification" }).click()
        await expect(page.getByRole("heading", { name: "New Verification Request" })).toBeVisible()

        await page.getByRole("combobox").click()
        await page.getByRole("option", { name: "Account / Profile" }).click()
        await page.getByPlaceholder(/My Instagram Profile/).fill(subject)
        await page.getByRole("button", { name: /Continue/ }).click()

        await expect(page.getByText("Step 2: Define Scope", { exact: true })).toBeVisible()
        await page.getByText("Account Level", { exact: true }).click()
        await page.getByRole("button", { name: /Continue/ }).click()

        await expect(page.getByText("Step 3: Claim Details", { exact: true })).toBeVisible()
        await page.getByRole("combobox").click()
        await page.getByRole("option", { name: "Identity / Ownership" }).click()
        await page.getByRole("button", { name: /Continue/ }).click()

        await expect(page.getByText("Step 4: Evidence", { exact: true })).toBeVisible()
        await page.getByPlaceholder("https://drive.google.com/...").fill("https://example.com/evidence.txt")
        await page.getByRole("button", { name: /Continue/ }).click()

        await expect(page.getByText("Step 5: Review & Pay", { exact: true })).toBeVisible()
        await page.getByRole("button", { name: "Pay & Submit" }).click()

        await expect(page).toHaveURL(/\/dashboard$/)
        const clientRow = page.getByRole("row").filter({ hasText: subject })
        await expect(clientRow).toContainText("queued")
    })

    await test.step("client signs out and admin moves the case into review", async () => {
        await page.locator("header").getByRole("button").click()
        await page.getByRole("menuitem", { name: "Log out" }).click()
        await expect(page).toHaveURL(/\/auth\/login/)

        await signIn(page, admin)
        await page.goto("/admin/queue")
        await expect(page.getByRole("heading", { name: "Verification Queue" })).toBeVisible()

        const adminRow = page.getByRole("row").filter({ hasText: subject })
        await expect(adminRow).toContainText("queued")
        await adminRow.getByRole("button", { name: "Change Status" }).click()
        await page.getByRole("menuitem", { name: "In Review" }).click()
        await expect(adminRow).toContainText("in_review")
    })

    await test.step("client sees the updated status", async () => {
        await context.clearCookies()
        await signIn(page, client)
        const clientRow = page.getByRole("row").filter({ hasText: subject })
        await expect(clientRow).toContainText("in review")
    })
})
