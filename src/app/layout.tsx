import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingActions } from "@/components/floating-actions";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Homzcare Dubai - AC Maintenance, Cleaning and Smart Home Services",
    template: "%s | Homzcare",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Homzcare Dubai",
    "HomeCare Dubai",
    "Villa AC maintenance Dubai",
    "AC maintenance Dubai Springs",
    "AC maintenance Jumeirah Golf Estates",
    "AC maintenance Dubai Hills Estate",
    "AC maintenance Al Barsha villas",
    "AC maintenance Palm Jumeirah villas",
    "AC maintenance Jumeirah Beach Residence villas",
    "Villa deep cleaning Dubai",
    "Cleaning company Dubai Springs",
    "Smart home automation Dubai villas",
    "CCTV installation Dubai villas",
    "Villa maintenance Dubai",
    "Electrician Dubai villas",
    "Plumber Dubai villas",
    "Handyman Dubai villas",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Homzcare Dubai - AC Maintenance, Cleaning and Smart Home Services",
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Homzcare Dubai - AC Maintenance, Residential Cleaning and Smart Home Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Homzcare Dubai - AC Maintenance, Cleaning and Smart Home Services",
    description: siteConfig.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
};

import { Montserrat, Fraunces, IBM_Plex_Sans, Bodoni_Moda, Dancing_Script, Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import { RevealObserver } from "@/components/reveal-observer";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex",
  weight: ["400", "500", "600"],
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rating",
  style: ["italic"],
  weight: ["700", "800"],
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cursive",
  weight: ["600", "700"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-garamond",
  style: ["italic"],
  weight: ["300", "400"],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${fraunces.variable} ${ibmPlexSans.variable} ${bodoniModa.variable} ${dancingScript.variable} ${playfairDisplay.variable} ${inter.variable} ${cormorantGaramond.variable}`}>
      <body className="bg-topo text-ink antialiased font-sans">
        <RevealObserver />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
