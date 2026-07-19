
import Link from "next/link"
import { ShieldCheck, FileText, CheckCircle, ArrowRight, Store, Users, Scale, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://proofnest.org/#organization",
      name: "Proofnest",
      url: "https://proofnest.org/",
    },
    {
      "@type": "WebSite",
      "@id": "https://proofnest.org/#website",
      url: "https://proofnest.org/",
      name: "Proofnest",
      description:
        "Proofnest gives marketplace sellers and makers an independent, evidence-backed verification page they can attach to any listing — proof that the product, process, or account behind a sale is real.",
      publisher: { "@id": "https://proofnest.org/#organization" },
      inLanguage: "en",
    },
  ],
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <ShieldCheck className="h-6 w-6" />
              <span className="hidden font-bold sm:inline-block">Proofnest</span>
            </Link>

            <nav className="flex items-center space-x-6 text-sm font-medium">
              <Link href="#features" className="transition-colors hover:text-foreground/80 text-foreground/60">Features</Link>
              <Link href="#pricing" className="transition-colors hover:text-foreground/80 text-foreground/60 opacity-50 cursor-not-allowed" title="🚧 Not implemented yet (Pricing section)">Pricing</Link>
            </nav>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">

            <Link href="/auth/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>

            <Link href="/new">
              <Button size="sm">Start Verification</Button>
            </Link>

          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
          <div className="container mx-auto flex max-w-[64rem] flex-col items-center gap-4 text-center">
            <Link href="/new">
              <Badge variant="outline" className="rounded-2xl py-1">
                Now accepting beta verifications
              </Badge>
            </Link>
            <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter">
              Verify Evidence. <br className="hidden sm:inline" />
              Preserve Decisions. <br className="hidden sm:inline" />
              Build Trust.
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
              Buyers doubt everything they can&apos;t touch. Proofnest reviews your evidence and gives you an
              independent verification page you can attach to any listing — proof that your product, your process,
              and your shop are exactly what you say they are. Private documents stay private.
            </p>
            <div className="space-x-4">
              <Link href="/new">
                <Button size="lg" className="h-11 px-8">
                  Verify Something
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button variant="outline" size="lg" className="h-11 px-8">
                  How it works
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section id="features" className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-24 rounded-3xl my-8">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
              Prove What Buyers Can&apos;t See
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Proofnest is the neutral third party between you and a skeptical buyer: your claim is reviewed against
              evidence, and the evidence is frozen in time.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            <Card>
              <CardHeader>
                <FileText className="h-10 w-10 mb-2 text-primary" />
                <CardTitle>Listing Snapshot</CardTitle>
                <CardDescription>Freeze what your listing said and showed on the day it was verified — so nobody can claim it promised something else.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CheckCircle className="h-10 w-10 mb-2 text-primary" />
                <CardTitle>Shop Ownership</CardTitle>
                <CardDescription>Prove the shop, store, or social account behind a sale is really yours — without ever sharing login credentials.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <ShieldCheck className="h-10 w-10 mb-2 text-primary" />
                <CardTitle>&ldquo;Made by Me&rdquo; Proof</CardTitle>
                <CardDescription>Show that you actually make what you sell — workshop photos, production video, and materials, reviewed and locked as evidence.</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Audiences */}
        <section className="container py-8 md:py-12 lg:py-24">
          <div className="mx-auto max-w-[64rem]">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
              <Badge variant="outline" className="rounded-2xl px-4 py-1">
                Built for specific, verifiable claims
              </Badge>
              <h2 className="font-heading text-3xl font-bold leading-[1.1] sm:text-3xl md:text-6xl">
                Who is Proofnest for?
              </h2>
              <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                Built first for sellers whose word is their product — and for the platforms and agencies that back them.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Card className="h-full border-primary/20 bg-gradient-to-b from-primary/[0.06] to-background">
                <CardHeader className="space-y-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Users className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-2xl">For sellers and makers</CardTitle>
                    <CardDescription className="text-base leading-7">
                      One verification page, attached to your listing, that answers the question every buyer silently
                      asks: &ldquo;is this real?&rdquo;
                    </CardDescription>
                  </div>
                  <ul className="space-y-4 text-sm leading-6 sm:text-base">
                    <li>
                      <span className="font-semibold">Handmade sellers and creators.</span>{" "}
                      Prove your Etsy or craft-fair products are made by you, in your workshop — not resold from a factory catalog.
                    </li>
                    <li>
                      <span className="font-semibold">High-value and collectible sellers.</span>{" "}
                      Back an eBay collectible, a vintage find, or a branded item on Vinted or Depop with reviewed ownership and condition evidence.
                    </li>
                    <li>
                      <span className="font-semibold">Sellers building a name across platforms.</span>{" "}
                      Your verification is portable: the same page and QR code work on every marketplace, your own site, and social profiles.
                    </li>
                    <li>
                      <span className="font-semibold">Anyone tired of &ldquo;trust me&rdquo;.</span>{" "}
                      Replace promises with a reviewed claim, frozen evidence, and a validity period a stranger can check in one click.
                    </li>
                  </ul>
                </CardHeader>
              </Card>

              <Card className="h-full border-primary/20 bg-gradient-to-b from-primary/[0.06] to-background">
                <CardHeader className="space-y-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Store className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-2xl">For platforms, agencies, and brands</CardTitle>
                    <CardDescription className="text-base leading-7">
                      A ready-made evidence-review layer: consistent decisions, public verification pages, and a full
                      audit trail — without building it in-house.
                    </CardDescription>
                  </div>
                  <ul className="space-y-4 text-sm leading-6 sm:text-base">
                    <li>
                      <span className="font-semibold">Specialist and handmade marketplaces.</span>{" "}
                      Reduce seller fraud with evidence reviews tied to individual sellers and listings — beyond basic account checks.
                    </li>
                    <li>
                      <span className="font-semibold">Marketplace agencies.</span>{" "}
                      Offer verification as part of onboarding the sellers you manage, with a consistent process across clients.
                    </li>
                    <li>
                      <span className="font-semibold">Brands with verified-seller programs.</span>{" "}
                      Anchor your program in independently reviewed evidence for luxury goods, art, collectibles, and craft.
                    </li>
                    <li>
                      <span className="font-semibold">Growing from here.</span>{" "}
                      The same claim-and-evidence model extends to manufacturing, insurance evidence, and supply-chain validation as Proofnest evolves.
                    </li>
                  </ul>
                </CardHeader>
              </Card>
            </div>

            <p className="mx-auto mt-6 max-w-[58rem] text-center text-xs leading-5 text-muted-foreground">
              Marketplace names are examples only. Proofnest is an independent service and is not affiliated with these platforms.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="container py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
              How Proofnest Works
            </h2>
          </div>
          <div className="mx-auto grid max-w-[64rem] grid-cols-1 gap-8 md:grid-cols-3 mt-12">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white text-xl font-bold mb-4">1</div>
              <h3 className="text-xl font-bold mb-2">Submit a Claim</h3>
              <p className="text-muted-foreground">Define exactly what should be verified and provide URLs, screenshots, and files as evidence.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white text-xl font-bold mb-4">2</div>
              <h3 className="text-xl font-bold mb-2">Independent Review</h3>
              <p className="text-muted-foreground">Your evidence is locked into a tamper-evident package and assessed by a qualified reviewer.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white text-xl font-bold mb-4">3</div>
              <h3 className="text-xl font-bold mb-2">Share the Result</h3>
              <p className="text-muted-foreground">Receive a public verification page and QR code you can attach to any listing or profile.</p>
            </div>
          </div>
          <div className="mt-12 flex justify-center">
            <Link href="/v/example">
              <Button variant="outline" size="lg" className="h-11 px-8">
                View Example Verification
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Trust model */}
        <section id="trust-model" className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-24 rounded-3xl my-8">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <Badge variant="outline" className="rounded-2xl px-4 py-1">
              Honest by design
            </Badge>
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
              What a Verification Means
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              A Proofnest verification is a scoped decision, not a claim of absolute truth. That precision is what makes it defensible.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            <Card>
              <CardHeader>
                <Scale className="h-10 w-10 mb-2 text-primary" />
                <CardTitle>Scoped</CardTitle>
                <CardDescription>Every decision states exactly what was verified, for which claim, and what its limits are. Nothing more is implied.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <FileText className="h-10 w-10 mb-2 text-primary" />
                <CardTitle>Evidence-based</CardTitle>
                <CardDescription>Decisions are tied to a fixed, hashed evidence package and a named review process — checkable long after the fact.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Clock className="h-10 w-10 mb-2 text-primary" />
                <CardTitle>Time-limited</CardTitle>
                <CardDescription>Verifications carry a validity period and can expire, be revoked, or be superseded — with full history preserved.</CardDescription>
              </CardHeader>
            </Card>
          </div>
          <p className="mx-auto max-w-[58rem] text-center text-sm leading-6 text-muted-foreground">
            Proofnest does not put private documents on a public blockchain. Only cryptographic proofs, timestamps, and decision records are anchored.
          </p>
        </section>
      </main>

      <footer className="py-6 md:px-8 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by <span className="font-bold">Proofnest Team</span>.
          </p>
          <p className="max-w-[36rem] text-center text-xs leading-5 text-muted-foreground md:text-right">
            A Proofnest verification records the result of a defined review process based on the evidence available at the stated time. It does not replace legal, regulatory, or professional advice.
          </p>
        </div>
      </footer>
    </div>
  )
}
