import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingActions } from "@/components/floating-actions";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Homzcare Dubai - AC Maintenance, Cleaning and Smart Home Services",
    template: "%s | Homzcare",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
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
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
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
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
};

import { Montserrat, Inter, Cormorant_Garamond, Bitter, Raleway, Newsreader, Epilogue, Oswald, Source_Serif_4, Bubblegum_Sans } from "next/font/google";
import { RevealObserver } from "@/components/reveal-observer";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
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

const bubblegumSans = Bubblegum_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bubblegum-sans",
  weight: ["400"],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${montserrat.variable} ${inter.variable} ${cormorantGaramond.variable} ${bitter.variable} ${raleway.variable} ${newsreader.variable} ${epilogue.variable} ${oswald.variable} ${sourceSerif4.variable} ${bubblegumSans.variable}`}>
      <body className="bg-topo text-ink antialiased font-sans">
        <RevealObserver />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <CookieConsentBanner />
        <ConsentAnalytics />
      </body>
    </html>
  );
}
