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
  title: "Proofnest - Verify Evidence. Build Trust.",
  description:
    "Proofnest provides independent, evidence-based verification for specific claims about accounts, online resources, ownership, and processes.",
  applicationName: "Proofnest",
  keywords: [
    "evidence verification",
    "claim verification",
    "account ownership verification",
    "listing verification",
    "independent verification",
    "digital evidence",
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
    title: "Proofnest - Verify Evidence. Build Trust.",
    description:
      "Independent, evidence-based verification for specific claims about accounts, resources, ownership, and processes.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Proofnest - Verify Evidence. Build Trust." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Proofnest - Verify Evidence. Build Trust.",
    description:
      "Independent, evidence-based verification for specific claims about accounts, resources, ownership, and processes.",
    images: [{ url: "/twitter-image", alt: "Proofnest - Verify Evidence. Build Trust." }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
