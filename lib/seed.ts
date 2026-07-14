
"use server"

import { prisma } from "@/lib/prisma"

export async function seedUsers() {
    // 1. Create Admin
    const adminEmail = "admin@proofnest.local"
    const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } })
    if (!existingAdmin) {
        await prisma.user.create({
            data: {
                email: adminEmail,
                name: "Super Admin",
                role: "ADMIN",
                image: "" // Hack: storing nothing
            }
        })
        console.log("Admin seeded")
    }

    // 2. Create Client
    const clientEmail = "client@proofnest.local"
    const existingClient = await prisma.user.findUnique({ where: { email: clientEmail } })
    if (!existingClient) {
        await prisma.user.create({
            data: {
                email: clientEmail,
                name: "Demo Client",
                role: "USER"
            }
        })
        console.log("Client seeded")
    }
}
