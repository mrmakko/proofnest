
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function QueuePage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Verification Queue</h1>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">Case ID</TableHead>
                            <TableHead>Subject</TableHead>
                            <TableHead>Claim</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>SLA</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell className="font-medium">#C-1024</TableCell>
                            <TableCell>Rolex Submariner (Listing)</TableCell>
                            <TableCell>Authenticity Match</TableCell>
                            <TableCell><Badge>In Review</Badge></TableCell>
                            <TableCell>23h remaining</TableCell>
                            <TableCell className="text-right">
                                <Link href="/admin/cases/c-1024" className="opacity-50 cursor-not-allowed" title="🚧 Not implemented yet">
                                    <Button size="sm" disabled>Review</Button>
                                </Link>
                            </TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium">#C-1025</TableCell>
                            <TableCell>@instagram_user</TableCell>
                            <TableCell>Ownership</TableCell>
                            <TableCell><Badge variant="secondary">Queued</Badge></TableCell>
                            <TableCell>48h remaining</TableCell>
                            <TableCell className="text-right">
                                <Link href="/admin/cases/c-1025" className="opacity-50 cursor-not-allowed" title="🚧 Not implemented yet">
                                    <Button size="sm" disabled>Open</Button>
                                </Link>
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
