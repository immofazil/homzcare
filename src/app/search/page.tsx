import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { SearchClient } from "./search-client";

export const metadata: Metadata = {
  title: "Search Services & Areas",
  description:
    "Search Homzcare AC maintenance, residential deep cleaning, smart home services, coverage across Palm Jumeirah and Dubai Springs, and maintenance guides.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Search Services & Areas",
    description:
      "Search Homzcare AC maintenance, residential deep cleaning, smart home services, and Dubai coverage areas.",
    url: `${siteConfig.url}/search`,
    siteName: siteConfig.name,
    images: [{ url: `${siteConfig.url}/og-image.jpg`, width: 1200, height: 630, alt: "Homzcare Search" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Search Services & Areas",
    description: "Search Homzcare services, Dubai coverage areas, and maintenance guides.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white">
          <div className="flex h-[340px] items-center justify-center bg-navy">
            <p className="text-sm text-white/85">Loading search results...</p>
          </div>
        </div>
      }
    >
      <SearchClient />
    </Suspense>
  );
}
