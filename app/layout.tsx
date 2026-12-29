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
  title: "QR Code Scanner - No Ads (Crystal Scan) | NQM Innovation Lab",
  description: "Fast, 100% ad-free QR and Barcode scanner with custom design tools for daily use. Developed by NQM Innovation Lab.",
  keywords: ["QR Code Scanner - No Ads", "QR scanner", "Barcode scanner", "QR generator", "Crystal Scan", "NQM Innovation Lab", "Material You", "Android app"],
  authors: [{ name: "NQM Innovation Lab", url: "https://pwhs.app" }],
  openGraph: {
    title: "QR Code Scanner - No Ads (Crystal Scan)",
    description: "Fast, 100% ad-free QR and Barcode scanner with custom design tools for daily use. Developed by NQM Innovation Lab.",
    url: "https://crystalscan.pwhs.app",
    siteName: "Crystal Scan by NQM Innovation Lab",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Crystal Scan App Icon",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crystal Scan - Fast QR & Barcode Utility",
    description: "Reliable QR and Barcode scanner with custom design tools for daily use.",
    images: ["/icon.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
