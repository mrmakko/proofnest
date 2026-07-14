
import type { NextAuthConfig } from "next-auth";

export const authConfig = {
    pages: {
        signIn: "/auth/login",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isOnPortal = nextUrl.pathname.startsWith("/dashboard") || nextUrl.pathname.startsWith("/new");
            const isOnAdmin = nextUrl.pathname.startsWith("/admin");

            if (isOnAdmin) return isLoggedIn && auth.user.role === "ADMIN";
            if (isOnPortal) return isLoggedIn;
            return true;
        },
        jwt({ token, user }) {
            if (user) token.role = user.role;
            return token;
        },
        session({ session, token }) {
            if (session.user && token.sub) {
                session.user.id = token.sub;
                session.user.role = token.role === "ADMIN" ? "ADMIN" : "USER";
            }
            return session;
        }
    },
    providers: [], // Configured in auth.ts
} satisfies NextAuthConfig;
