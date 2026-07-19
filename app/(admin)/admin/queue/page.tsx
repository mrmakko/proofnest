

import { Table, TableBody, TableHead, TableHeader, TableRow, TableCell } from "@/components/ui/table"

import { prisma } from "@/lib/prisma"
import { AdminCaseRow } from "./case-row"

export const dynamic = "force-dynamic" // Ensure real-time data

export default async function QueuePage() {
    // Fetch all cases for admin
    const cases = await prisma.verificationCase.findMany({
        include: {
            claim: {
                include: {
                    subject: true
                }
            },
            evidencePack: {
                include: {
                    items: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    })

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
                            <TableHead>Evidence</TableHead>
                            <TableHead>SLA</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cases.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                                    No cases in queue.
                                </TableCell>
                            </TableRow>
                        ) : (
                            cases.map((c) => (
                                <AdminCaseRow key={c.id} caseData={c} />
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

