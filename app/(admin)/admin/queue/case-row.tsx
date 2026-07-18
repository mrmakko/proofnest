
"use client"

import { decideCase, updateCaseStatus } from "@/app/actions"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, Loader2 } from "lucide-react"
import { useState } from "react"
import { TableRow, TableCell } from "@/components/ui/table"
import type { Prisma } from "@prisma/client"

type AdminCase = Prisma.VerificationCaseGetPayload<{
    include: { claim: { include: { subject: true } } }
}>

export function AdminCaseRow({ caseData }: { caseData: AdminCase }) {
    const [isUpdating, setIsUpdating] = useState(false)

    const handleStatusChange = async (newStatus: string) => {
        setIsUpdating(true)
        await updateCaseStatus(caseData.id, newStatus)
        setIsUpdating(false)
    }

    const handleDecision = async (verdict: "pass" | "fail" | "uncertain") => {
        setIsUpdating(true)
        const result = await decideCase({ caseId: caseData.id, verdict })
        if (!result.success) alert(result.error)
        setIsUpdating(false)
    }

    return (
        <TableRow>
            <TableCell className="font-medium font-mono text-xs">#{caseData.publicId.slice(0, 8)}</TableCell>
            <TableCell>
                <div className="flex flex-col">
                    <span className="font-medium">{caseData.claim.subject.label}</span>
                    <span className="text-xs text-muted-foreground capitalize">{caseData.claim.subject.type}</span>
                </div>
            </TableCell>
            <TableCell className="max-w-[200px]" title={caseData.claim.statement}>
                <div className="truncate">{caseData.claim.statement}</div>
            </TableCell>
            <TableCell>
                <Badge variant="outline">{caseData.status}</Badge>
            </TableCell>
            <TableCell>
                {/* SLA Mock */}
                <span className="text-xs text-muted-foreground">--</span>
            </TableCell>
            <TableCell className="text-right">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" disabled={isUpdating}>
                            {isUpdating ? <Loader2 className="h-3 w-3 animate-spin" /> : "Change Status"}
                            {!isUpdating && <ChevronDown className="ml-1 h-3 w-3" />}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Workflow</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleStatusChange("queued")}>Queued</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange("in_review")}>In Review</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange("cancelled")}>Cancelled</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>Decide</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleDecision("pass")}>Verified (pass)</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDecision("fail")}>Rejected (fail)</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDecision("uncertain")}>Inconclusive</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>Lifecycle</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleStatusChange("revoked")}>Revoked</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange("superseded")}>Superseded</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange("disputed")}>Disputed</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange("expired")}>Expired</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </TableCell>
        </TableRow>
    )
}
