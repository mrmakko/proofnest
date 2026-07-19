import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://proofnest.org"),
  title: "Proofnest - Verify Evidence. Preserve Decisions. Build Trust.",
  description:
    "Proofnest turns evidence into independently verifiable decisions: tamper-evident Evidence Packs, scoped review decisions, and publicly anchored verification pages. For auditors, authenticators, custodians, and platforms.",
  applicationName: "Proofnest",
  keywords: [
    "evidence verification",
    "verifiable audit reports",
    "proof of reserves evidence",
    "crypto audit evidence",
    "RWA verification",
    "luxury authentication QR passport",
    "seller verification",
    "listing verification",
    "tamper-evident audit trail",
    "proof bundle",
    "merkle anchoring",
  ],
  authors: [{ name: "Proofnest Team", url: "https://proofnest.org" }],
  creator: "Proofnest Team",
  publisher: "Proofnest",
  alternates: { canonical: "/" },
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Proofnest",
    title: "Proofnest - Verify Evidence. Preserve Decisions. Build Trust.",
    description:
      "Tamper-evident Evidence Packs, scoped review decisions, and publicly anchored verification pages — for auditors, authenticators, custodians, and platforms.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Proofnest - Verify Evidence. Preserve Decisions. Build Trust." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Proofnest - Verify Evidence. Preserve Decisions. Build Trust.",
    description:
      "Tamper-evident Evidence Packs, scoped review decisions, and publicly anchored verification pages — for auditors, authenticators, custodians, and platforms.",
    images: [{ url: "/twitter-image", alt: "Proofnest - Verify Evidence. Preserve Decisions. Build Trust." }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // suppressHydrationWarning: browser extensions (anti-fingerprinting etc.)
  // inject attributes into <html> before React hydrates; only this tag's
  // attribute diff is suppressed, children are still validated.
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
