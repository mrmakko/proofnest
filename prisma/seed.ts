import { PrismaClient, UserRole } from "@prisma/client"
import { hash } from "bcryptjs"

const prisma = new PrismaClient()

const isProduction = process.env.NODE_ENV === "production"

function seedCredential(name: string, developmentDefault: string) {
    const value = process.env[name]?.trim()

    if (value) return value
    if (!isProduction) return developmentDefault

    throw new Error(`${name} must be set when seeding in production`)
}

async function main() {
    const adminEmail = seedCredential("SEED_ADMIN_EMAIL", "admin@proofnest.local")
    const adminPassword = seedCredential("SEED_ADMIN_PASSWORD", "admin123")
    const clientEmail = seedCredential("SEED_CLIENT_EMAIL", "client@proofnest.local")
    const clientPassword = seedCredential("SEED_CLIENT_PASSWORD", "client123")

    const [adminPasswordHash, clientPasswordHash] = await Promise.all([
        hash(adminPassword, 12),
        hash(clientPassword, 12),
    ])

    await prisma.user.upsert({
        where: { email: adminEmail },
        update: {
            name: "Super Admin",
            passwordHash: adminPasswordHash,
            role: UserRole.ADMIN,
        },
        create: {
            email: adminEmail,
            name: "Super Admin",
            passwordHash: adminPasswordHash,
            role: UserRole.ADMIN,
        },
    })

    await prisma.user.upsert({
        where: { email: clientEmail },
        update: {
            name: "Demo Client",
            passwordHash: clientPasswordHash,
            role: UserRole.USER,
        },
        create: {
            email: clientEmail,
            name: "Demo Client",
            passwordHash: clientPasswordHash,
            role: UserRole.USER,
        },
    })
}

main()
    .then(() => console.log("Demo users seeded"))
    .catch((error) => {
        console.error(error)
        process.exitCode = 1
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
