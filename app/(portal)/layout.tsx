
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShieldCheck } from "lucide-react"

export default function PortalLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col">

            <header className="border-b bg-background">
                <div className="container mx-auto flex h-16 items-center px-4">
                    <Link href="/dashboard" className="flex items-center space-x-2 mr-6">
                        <ShieldCheck className="h-6 w-6" />
                        <span className="font-bold">Proofnest Portal</span>
                    </Link>
                    <nav className="flex items-center space-x-4 lg:space-x-6 text-sm font-medium">
                        <Link href="/dashboard" className="transition-colors hover:text-foreground/80 text-foreground">Dashboard</Link>
                        <Link href="/settings" className="transition-colors hover:text-foreground/80 text-muted-foreground opacity-50 cursor-not-allowed" title="🚧 Not implemented yet">Settings</Link>
                    </nav>
                    <div className="ml-auto flex items-center space-x-4">
                        <Link href="/new">
                            <Button>New Verification</Button>
                        </Link>
                    </div>
                </div>
            </header>
            <main className="flex-1 p-8 pt-6">
                {children}
            </main>
        </div>
    )
}
