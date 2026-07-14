
"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, ChevronRight, Upload, Globe, User } from "lucide-react"

// Form Schema
const formSchema = z.object({
    subjectType: z.enum(["person", "account", "object", "process"]),
    subjectLabel: z.string().min(2, "Label must be at least 2 characters"),
    scope: z.enum(["account", "resource"]),
    resourceUrl: z.string().url("Enter a valid resource URL").optional().or(z.literal("")),
    claimType: z.enum(["ownership", "authenticity", "process"], {
        message: "Please select a claim type",
    }),
    claimStatement: z.string().min(10, "Statement must be descriptive"),
    evidenceUrl: z.string().url("Enter a valid evidence URL").optional().or(z.literal("")),
}).superRefine((data, context) => {
    if (data.scope === "resource" && !data.resourceUrl) {
        context.addIssue({
            code: "custom",
            path: ["resourceUrl"],
            message: "Resource URL is required for resource verification",
        })
    }
})

type FormData = z.infer<typeof formSchema>

import { createVerificationRequest } from "@/app/actions"
import { useRouter } from "next/navigation"

export default function NewVerificationPage() {
    const [step, setStep] = useState(1)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isPaying] = useState(false)
    const router = useRouter()

    // ... form setup
    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            subjectType: "account",
            subjectLabel: "",
            scope: "account",
            claimStatement: "",
        },
        mode: "onChange",
    })

    // Watch values for conditional rendering
    const scope = form.watch("scope")

    const nextStep = async () => {
        // Validate current step fields before moving
        let valid = false
        if (step === 1) valid = await form.trigger(["subjectType", "subjectLabel"])
        if (step === 2) valid = await form.trigger(["scope", "resourceUrl"])
        if (step === 3) valid = await form.trigger(["claimType", "claimStatement"])
        if (step === 4) valid = await form.trigger(["evidenceUrl"])

        if (valid || step === 5) { // Step 4 evidenceUrl is optional in schema? No, make it required in logic if needed, but schema says optional. Let's assume optional for wizard flow but should warn.
            setStep((s) => Math.min(s + 1, 5))
        }
    }

    const prevStep = () => setStep((s) => Math.max(s - 1, 1))

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true)
        try {
            await createVerificationRequest(data)
            // Redirect to case status page (we need to implement this page next)
            router.push(`/dashboard`) // Temporary redirect to dashboard until case view exists
            // In real flow: router.push(`/cases/${result.caseId}`)
        } catch (error) {
            console.error("Submission failed", error)
            alert("Something went wrong. Check console.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">New Verification Request</h1>
                <p className="text-muted-foreground">Follow the steps to submit your claim for verification.</p>
            </div>

            {/* Stepper */}
            <div className="flex items-center justify-between mb-8">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center">
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${step >= i ? "border-primary bg-primary text-white" : "border-muted text-muted-foreground"}`}>
                            {step > i ? <CheckCircle2 className="w-5 h-5" /> : i}
                        </div>
                        {i < 5 && <div className={`w-12 h-1 mx-2 ${step > i ? "bg-primary" : "bg-muted"}`} />}
                    </div>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>
                        {step === 1 && "Step 1: Define Subject"}
                        {step === 2 && "Step 2: Define Scope"}
                        {step === 3 && "Step 3: Claim Details"}
                        {step === 4 && "Step 4: Evidence"}
                        {step === 5 && "Step 5: Review & Pay"}
                    </CardTitle>
                    <CardDescription>
                        {step === 1 && "Who or what is this verification about?"}
                        {step === 2 && "Are you verifying an entire account or a specific item?"}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6">

                        {/* Step 1 */}
                        {step === 1 && (
                            <div className="space-y-4">
                                <div className="grid gap-2">
                                    <Label>Subject Type</Label>
                                    <Select
                                        onValueChange={(val) => form.setValue("subjectType", val as FormData["subjectType"])}
                                        defaultValue={form.getValues("subjectType")}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="person">Person</SelectItem>
                                            <SelectItem value="account">Account / Profile</SelectItem>
                                            <SelectItem value="object">Physical Object</SelectItem>
                                            <SelectItem value="process">Business Process</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Label / Name</Label>
                                    <Input {...form.register("subjectLabel")} placeholder="e.g. My Instagram Profile, Vintage Rolex, QA Process" />
                                    {form.formState.errors.subjectLabel && <p className="text-red-500 text-sm">{form.formState.errors.subjectLabel.message}</p>}
                                </div>
                            </div>
                        )}

                        {/* Step 2 */}
                        {step === 2 && (
                            <div className="space-y-6">
                                <RadioGroup
                                    onValueChange={(val) => form.setValue("scope", val as FormData["scope"])}
                                    defaultValue={form.getValues("scope")}
                                    className="grid grid-cols-2 gap-4"
                                >
                                    <div>
                                        <RadioGroupItem value="account" id="scope-account" className="peer sr-only" />
                                        <Label
                                            htmlFor="scope-account"
                                            className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                        >
                                            <User className="mb-3 h-6 w-6" />
                                            Account Level
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="resource" id="scope-resource" className="peer sr-only" />
                                        <Label
                                            htmlFor="scope-resource"
                                            className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                        >
                                            <Globe className="mb-3 h-6 w-6" />
                                            Specific Resource
                                        </Label>
                                    </div>
                                </RadioGroup>

                                {scope === "resource" && (
                                    <div className="grid gap-2 animate-in fade-in-50">
                                        <Label>Resource URL</Label>
                                        <Input {...form.register("resourceUrl")} placeholder="https://..." />
                                        <p className="text-sm text-muted-foreground">The specific listing, post, or page you want to verify.</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Step 3 */}
                        {step === 3 && (
                            <div className="space-y-4">
                                <div className="grid gap-2">
                                    <Label>Claim Type</Label>
                                    <Select
                                        onValueChange={(val) => {
                                            form.setValue("claimType", val as FormData["claimType"]);
                                            if (val === "authenticity") form.setValue("claimStatement", "This item matches the provided description and evidence.");
                                            if (val === "ownership") form.setValue("claimStatement", "I confirm ownership and control of this account.");
                                        }}
                                        defaultValue={form.getValues("claimType")}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select claim category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="ownership">Identity / Ownership</SelectItem>
                                            <SelectItem value="authenticity">Authenticity / Condition</SelectItem>
                                            <SelectItem value="process">Process Compliance</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Claim Statement</Label>
                                    <Input {...form.register("claimStatement")} />
                                    <p className="text-sm text-muted-foreground">This statement will appear on the public verification page.</p>
                                </div>
                            </div>
                        )}

                        {/* Step 4 */}
                        {step === 4 && (
                            <div className="space-y-4">
                                <div className="border-2 border-dashed rounded-lg p-12 text-center">
                                    <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                                    <h3 className="mt-2 text-sm font-semibold text-foreground">Upload Evidence Pack</h3>
                                    <p className="mt-1 text-sm text-muted-foreground">Drag and drop screenshots, photos, or documents.</p>
                                    <Button variant="secondary" className="mt-4" type="button">Select Files</Button>
                                    <div className="mt-4">
                                        <Label className="text-left mb-2 block">Or provide a secure download link (GDrive/Dropbox)</Label>
                                        <Input {...form.register("evidenceUrl")} placeholder="https://drive.google.com/..." />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 5 */}
                        {step === 5 && (
                            <div className="space-y-6">
                                <div className="bg-muted p-4 rounded-lg space-y-2">
                                    <div className="flex justify-between">
                                        <span className="font-semibold">Subject:</span>
                                        <span>{form.getValues("subjectLabel")}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-semibold">Type:</span>
                                        <span>{form.getValues("claimType")}</span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between text-lg font-bold">
                                        <span>Total (Escrow):</span>
                                        <span>50.00 USDC</span>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Funds will be held in a smart contract. If verification is not completed within 72 hours, you will be automatically refunded.
                                </p>
                            </div>
                        )}

                    </form>
                </CardContent>
                <CardFooter className="flex justify-between">

                    <Button variant="outline" onClick={prevStep} disabled={step === 1 || isSubmitting}>Back</Button>
                    {step < 5 ? (
                        <Button onClick={nextStep}>Continue <ChevronRight className="ml-2 h-4 w-4" /></Button>
                    ) : (
                        <Button onClick={form.handleSubmit(onSubmit)} disabled={isSubmitting}>
                            {isSubmitting ? "Processing..." : "Pay & Submit"}
                        </Button>
                    )}

                </CardFooter>

            </Card>

            {/* Payment Overlay */}
            {isPaying && (
                <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
                    <Card className="w-[350px]">
                        <CardHeader className="text-center">
                            <CardTitle>Processing Payment</CardTitle>
                            <CardDescription>Escrow Smart Contract Interaction</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center py-6 space-y-4">
                            <div className="relative h-16 w-16">
                                <div className="absolute inset-0 rounded-full border-4 border-muted"></div>
                                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                            </div>
                            <p className="text-sm text-muted-foreground animate-pulse">Waiting for network confirmation...</p>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    )
}
