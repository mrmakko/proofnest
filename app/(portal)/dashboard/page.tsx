
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { PlusCircle } from "lucide-react"


export default function DashboardPage() {
    return (
        <div className="flex-1 space-y-4 container mx-auto">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <div className="flex items-center space-x-2">
                    <Link href="/new">
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            New Verification
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Empty State or Table */}
            <Card>
                <CardHeader>
                    <CardTitle>My Verifications</CardTitle>
                    <CardDescription>
                        You have no verification requests yet.
                    </CardDescription>
                </CardHeader>
                <CardContent className="h-[300px] flex flex-col items-center justify-center space-y-4">
                    <p className="text-muted-foreground">Start by submitting a new claim.</p>
                    <Link href="/new">
                        <Button variant="outline">Create Verification Request</Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    )
}
