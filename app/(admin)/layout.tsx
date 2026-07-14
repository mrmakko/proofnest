
import Link from "next/link"
import { ShieldAlert, List } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
    robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen">
            <aside className="w-64 border-r bg-muted/40 hidden md:block">
                <div className="flex h-16 items-center px-6 border-b">
                    <ShieldAlert className="h-6 w-6 mr-2" />
                    <span className="font-bold">Proofnest Admin</span>
                </div>
                <nav className="p-4 space-y-2">
                    <Link href="/admin/queue" className="flex items-center p-2 rounded-md hover:bg-accent hover:text-accent-foreground text-sm font-medium">
                        <List className="mr-2 h-4 w-4" />
                        Queue
                    </Link>
                </nav>
            </aside>
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    )
}
