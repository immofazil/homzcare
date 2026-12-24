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

import { Montserrat, IBM_Plex_Sans, Inter, Cormorant_Garamond, Bitter, Raleway, Newsreader, Epilogue, Oswald, Source_Serif_4, Archivo_Narrow, Tenor_Sans, Bubblegum_Sans } from "next/font/google";
import { RevealObserver } from "@/components/reveal-observer";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex",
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

const bitter = Bitter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bitter",
  weight: ["500", "600", "700"],
});

const raleway = Raleway({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-raleway",
  weight: ["400", "500", "600", "700"],
});

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
  weight: ["400", "500", "600", "700"],
});

const epilogue = Epilogue({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-epilogue",
  weight: ["400", "500", "600", "700"],
});

const oswald = Oswald({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-oswald",
  weight: ["400", "500", "600", "700"],
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-serif-4",
  weight: ["400", "500", "600", "700"],
});

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo-narrow",
  weight: ["400", "500", "600", "700"],
});

const tenorSans = Tenor_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-tenor-sans",
  weight: ["400"],
});

const bubblegumSans = Bubblegum_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bubblegum-sans",
  weight: ["400"],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${ibmPlexSans.variable} ${inter.variable} ${cormorantGaramond.variable} ${bitter.variable} ${raleway.variable} ${newsreader.variable} ${epilogue.variable} ${oswald.variable} ${sourceSerif4.variable} ${archivoNarrow.variable} ${tenorSans.variable} ${bubblegumSans.variable}`}>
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
