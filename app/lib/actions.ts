"use server"

import { signIn } from "@/lib/auth"

import { AuthError } from "next-auth"
import { redirect } from "next/navigation"


export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        console.log("Attempting sign in...")

        // Note: In NextAuth v5, signIn returns a promise that resolves on error but throws on success (REDIRECT).
        // However, with redirect: false, it returns an object.
        const result = await signIn("credentials", {
            ...Object.fromEntries(formData),
            redirect: false, // Prevent auto-redirect to debug
        })

        console.log("Sign in result (redirect:false):", result)

        if (!result?.error) {
            console.log("Login successful! Redirecting to dashboard...")
            redirect("/dashboard")
        }

        // If we're here with redirect:false, check error
        if (result?.error) {
            console.error("Sign in error result:", result.error)
            return "Invalid credentials."
        }
    } catch (error) {
        if (error instanceof AuthError) {
            console.error("AuthError caught:", error.type)
            switch (error.type) {
                case "CredentialsSignin":
                    return "Invalid credentials."
                default:
                    return "Something went wrong."
            }
        }
        console.log("Caught unknown error (maybe redirect?):", error)
        throw error // Rethrow redirect
    }
}
