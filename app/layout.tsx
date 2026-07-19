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
    "Independent, evidence-backed verification for marketplace sellers and makers. Attach a reviewed verification page to any listing — proof your product, process, and shop are real.",
  applicationName: "Proofnest",
  keywords: [
    "seller verification",
    "handmade verification",
    "listing verification",
    "marketplace seller trust",
    "authenticity verification",
    "shop ownership verification",
    "evidence verification",
    "independent verification",
    "proof bundle",
    "tamper-evident audit trail",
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
      "Independent, evidence-backed verification for marketplace sellers and makers — a reviewed verification page you can attach to any listing.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Proofnest - Verify Evidence. Preserve Decisions. Build Trust." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Proofnest - Verify Evidence. Preserve Decisions. Build Trust.",
    description:
      "Independent, evidence-backed verification for marketplace sellers and makers — a reviewed verification page you can attach to any listing.",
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
