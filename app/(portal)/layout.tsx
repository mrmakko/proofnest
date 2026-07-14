
import Link from "next/link"
import { signOut, auth } from "@/lib/auth"
import { ShieldCheck, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Metadata } from "next"

export const metadata: Metadata = {
    robots: { index: false, follow: false },
}

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
    const session = await auth()
    const user = session?.user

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
                        {user && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={user.image || ""} alt={user.name || ""} />
                                            <AvatarFallback>{user.name?.[0] || "U"}</AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56" align="end" forceMount>
                                    <DropdownMenuLabel className="font-normal">
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium leading-none">{user.name}</p>
                                            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <form action={async () => {
                                        "use server"
                                        await signOut({ redirectTo: "/auth/login" })
                                    }}>
                                        <DropdownMenuItem asChild>
                                            <button className="w-full flex items-center cursor-pointer">
                                                <LogOut className="mr-2 h-4 w-4" />
                                                <span>Log out</span>
                                            </button>
                                        </DropdownMenuItem>
                                    </form>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    </div>
                </div>
            </header>
            <main className="flex-1 space-y-4 p-8 pt-6">
                {children}
            </main>
        </div>
    )
}
