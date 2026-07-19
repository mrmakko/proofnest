
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { auth } from "@/lib/auth"
import { paymentsEnabled } from "@/lib/payments"
import { prisma } from "@/lib/prisma"
import { PayButton } from "./pay-button"
import { Badge } from "@/components/ui/badge"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

export default async function DashboardPage() {
    const session = await auth()
    if (!session?.user) return null // Handled by layout/middleware usually

    const cases = await prisma.verificationCase.findMany({
        where: {
            requesterId: session.user.id
        },
        include: {
            claim: {
                include: {
                    subject: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    })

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

            <Card>
                <CardHeader>
                    <CardTitle>My Verifications</CardTitle>
                    <CardDescription>
                        {cases.length > 0
                            ? `You have ${cases.length} active request(s).`
                            : "You have no verification requests yet."}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {cases.length === 0 ? (
                        <div className="h-[200px] flex flex-col items-center justify-center space-y-4">
                            <p className="text-muted-foreground">Start by submitting a new claim.</p>
                            <Link href="/new">
                                <Button variant="outline">Create Verification Request</Button>
                            </Link>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[100px]">ID</TableHead>
                                    <TableHead>Subject</TableHead>
                                    <TableHead>Claim</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Created</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {cases.map((verification) => (
                                    <TableRow key={verification.id}>
                                        <TableCell className="font-medium font-mono text-xs">
                                            #{verification.publicId.slice(0, 8)}...
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-medium">{verification.claim.subject.label}</span>
                                                <span className="text-xs text-muted-foreground capitalize">{verification.claim.subject.type}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="max-w-[200px] truncate" title={verification.claim.statement}>
                                            {verification.claim.statement}
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge status={verification.status} />
                                        </TableCell>
                                        <TableCell>
                                            {new Date(verification.createdAt).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {verification.status === "awaiting_payment" && paymentsEnabled() ? (
                                                <PayButton caseId={verification.id} />
                                            ) : ["decided", "expired", "revoked", "superseded", "disputed"].includes(verification.status) ? (
                                                <Link href={`/v/${verification.publicId}`}>
                                                    <Button variant="ghost" size="sm">View</Button>
                                                </Link>
                                            ) : (
                                                <Button variant="ghost" size="sm" disabled className="opacity-50" title="Available after a decision is published">
                                                    View
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

function StatusBadge({ status }: { status: string }) {
    // draft | awaiting_payment | queued | in_review | decided | expired | cancelled
    const styles: Record<string, string> = {
        draft: "bg-slate-100 text-slate-800",
        awaiting_payment: "bg-orange-100 text-orange-800",
        queued: "bg-blue-100 text-blue-800",
        in_review: "bg-purple-100 text-purple-800",
        decided: "bg-green-100 text-green-800",
        expired: "bg-orange-100 text-orange-800",
        revoked: "bg-red-100 text-red-800",
        superseded: "bg-orange-100 text-orange-800",
        disputed: "bg-orange-100 text-orange-800",
    }

    return (
        <Badge variant="outline" className={`${styles[status] || "bg-gray-100"} border-0`}>
            {status.replace("_", " ")}
        </Badge>
    )
}

