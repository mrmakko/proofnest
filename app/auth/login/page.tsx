
"use client"



import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { authenticate } from "@/app/lib/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShieldCheck, Loader2 } from "lucide-react"


export default function LoginPage() {
    const [errorMessage, dispatch] = useActionState(authenticate, undefined)


    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 dark:bg-gray-900 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <div className="flex flex-col items-center justify-center text-center">
                    <ShieldCheck className="h-12 w-12 text-primary" />
                    <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                        Sign in to Proofnest
                    </h2>
                </div>

                <form action={dispatch} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" placeholder="name@example.com" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" name="password" type="password" required />
                    </div>

                    <div className="text-sm text-red-500 font-medium h-5">
                        {errorMessage}
                    </div>

                    <LoginButton />
                </form>

                <div className="mt-4 p-4 bg-muted rounded-md text-xs font-mono space-y-1">
                    <p className="font-bold mb-2">Demo Credentials:</p>
                    <p>Admin: admin@proofnest.local / admin123</p>
                    <p>Client: client@proofnest.local / client123</p>
                </div>
            </div>
        </div>
    )
}

function LoginButton() {
    const { pending } = useFormStatus()

    return (
        <Button className="w-full" aria-disabled={pending} disabled={pending}>
            {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign in
        </Button>
    )
}
