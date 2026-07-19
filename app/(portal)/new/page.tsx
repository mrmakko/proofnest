
"use client"

import { useRef, useState } from "react"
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
import { CheckCircle2, ChevronRight, Upload, Globe, User, FileText, X } from "lucide-react"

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

const MAX_EVIDENCE_FILES = 10
const MAX_FILE_BYTES = 25 * 1024 * 1024

type SelectedFile = {
    file: File
    sha256: string | null // null while hashing
}

async function sha256HexBrowser(file: File): Promise<string> {
    const digest = await crypto.subtle.digest("SHA-256", await file.arrayBuffer())
    return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
}

function formatBytes(bytes: number): string {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(0)} KB`
    return `${bytes} B`
}

export default function NewVerificationPage() {
    const [step, setStep] = useState(1)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [selectedFiles, setSelectedFiles] = useState<SelectedFile[]>([])
    const [fileError, setFileError] = useState<string | null>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const router = useRouter()

    const addFiles = (incoming: FileList | null) => {
        if (!incoming) return
        setFileError(null)
        const next = [...selectedFiles]
        for (const file of Array.from(incoming)) {
            if (next.length >= MAX_EVIDENCE_FILES) {
                setFileError(`At most ${MAX_EVIDENCE_FILES} files per submission.`)
                break
            }
            if (file.size > MAX_FILE_BYTES) {
                setFileError(`"${file.name}" is over the 25 MB per-file limit.`)
                continue
            }
            if (next.some((f) => f.file.name === file.name && f.file.size === file.size)) continue
            next.push({ file, sha256: null })
            sha256HexBrowser(file).then((hash) => {
                setSelectedFiles((current) =>
                    current.map((f) => (f.file === file ? { ...f, sha256: hash } : f)),
                )
            })
        }
        setSelectedFiles(next)
    }

    const removeFile = (target: File) => {
        setSelectedFiles((current) => current.filter((f) => f.file !== target))
        setFileError(null)
    }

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
            const payload = new window.FormData()
            for (const [key, value] of Object.entries(data)) {
                if (value !== undefined && value !== null) payload.append(key, String(value))
            }
            for (const { file } of selectedFiles) payload.append("files", file)
            const result = await createVerificationRequest(payload)
            if (result.checkoutUrl) {
                window.location.href = result.checkoutUrl
                return
            }
            router.push(`/dashboard`)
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
                        {step === 5 && "Step 5: Review & Submit"}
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
                                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                                    <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                                    <h3 className="mt-2 text-sm font-semibold text-foreground">Upload Evidence Files</h3>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Screenshots, photos, or documents. Up to {MAX_EVIDENCE_FILES} files, 25 MB each.
                                        Each file is fingerprinted with SHA-256 and locked on submission.
                                    </p>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        multiple
                                        className="hidden"
                                        onChange={(e) => {
                                            addFiles(e.target.files)
                                            e.target.value = ""
                                        }}
                                    />
                                    <Button
                                        variant="secondary"
                                        className="mt-4"
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        Select Files
                                    </Button>
                                    <div className="mt-4">
                                        <Label className="text-left mb-2 block">Or provide a secure download link (GDrive/Dropbox)</Label>
                                        <Input {...form.register("evidenceUrl")} placeholder="https://drive.google.com/..." />
                                    </div>
                                </div>

                                {fileError && <p className="text-red-500 text-sm">{fileError}</p>}

                                {selectedFiles.length > 0 && (
                                    <ul className="space-y-2">
                                        {selectedFiles.map(({ file, sha256 }) => (
                                            <li key={`${file.name}-${file.size}`} className="flex items-start gap-3 rounded-md border p-3 text-sm">
                                                <FileText className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" />
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-medium truncate">{file.name}</span>
                                                        <span className="text-muted-foreground shrink-0">{formatBytes(file.size)}</span>
                                                    </div>
                                                    <p className="font-mono text-xs text-muted-foreground break-all">
                                                        {sha256 ? `sha256: ${sha256}` : "Computing SHA-256…"}
                                                    </p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => removeFile(file)}
                                                    className="text-muted-foreground hover:text-foreground shrink-0"
                                                    aria-label={`Remove ${file.name}`}
                                                >
                                                    <X className="h-4 w-4" />
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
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
                                    <div className="flex justify-between">
                                        <span className="font-semibold">Evidence files:</span>
                                        <span>{selectedFiles.length > 0 ? `${selectedFiles.length} file(s), hashed` : "None (link only)"}</span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between text-lg font-bold">
                                        <span>Standard review:</span>
                                        <span>$49.00</span>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "1" ? (
                                        <>
                                            On submission your evidence package is locked and hashed, and you are
                                            redirected to our secure checkout. The review starts after payment. If no
                                            decision is reached, you receive a full refund.
                                        </>
                                    ) : (
                                        <>
                                            On submission your evidence package is locked and hashed. During the beta we
                                            will contact you about payment after reviewing your submission — you will
                                            not be charged automatically. If no decision is reached, you pay nothing.
                                        </>
                                    )}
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
                            {isSubmitting ? "Processing..." : "Submit for Review"}
                        </Button>
                    )}

                </CardFooter>

            </Card>

        </div>
    )
}
