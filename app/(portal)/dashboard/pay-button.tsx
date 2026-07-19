"use client"

import { startCaseCheckout } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { useState } from "react"

export function PayButton({ caseId }: { caseId: string }) {
    const [isLoading, setIsLoading] = useState(false)

    const handleClick = async () => {
        setIsLoading(true)
        const result = await startCaseCheckout(caseId)
        if (result.success) {
            window.location.href = result.checkoutUrl
            return
        }
        alert(result.error)
        setIsLoading(false)
    }

    return (
        <Button size="sm" onClick={handleClick} disabled={isLoading}>
            {isLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : "Pay"}
        </Button>
    )
}
