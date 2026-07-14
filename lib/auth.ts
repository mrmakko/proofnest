
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { authConfig } from "./auth.config"
import { compare } from "bcryptjs"

const authSecret = process.env.AUTH_SECRET

if (process.env.NODE_ENV === "production" && !authSecret) {
    throw new Error("AUTH_SECRET must be set in production")
}

export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    trustHost: true,
    secret: authSecret,
    providers: [
        Credentials({
            async authorize(credentials) {
                const parsedCredentials = z.object({ email: z.string().email(), password: z.string().min(6) }).safeParse(credentials);

                if (parsedCredentials.success) {
                    const { email, password } = parsedCredentials.data;
                    const user = await prisma.user.findUnique({ where: { email } });

                    if (!user?.passwordHash) return null;

                    return await compare(password, user.passwordHash) ? user : null;
                }
                console.log("Invalid credentials");
                return null;
            }
        })
    ]
})
