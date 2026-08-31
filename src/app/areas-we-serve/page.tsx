import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { areas } from "@/lib/data";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { CTASection } from "@/components/sections";
import { AreasClient } from "./areas-client";

export const metadata: Metadata = {
  title: "Areas We Serve | Smart Home & Engineering Coverage Across Dubai",
  description:
    "Explore the Dubai Luxury District Atlas: Palm Jumeirah, Dubai Marina, Downtown Dubai, Dubai Hills Estate, Business Bay, JBR, JLT, Al Barsha, Bur Dubai, and Deira.",
  alternates: { canonical: "/areas-we-serve" },
};

export default function AreasPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Areas We Serve", url: `${siteConfig.url}/areas-we-serve` },
          ]),
        ]}
      />

      {/* Editorial Header */}
      <section className="bg-soft border-b border-line/60 py-14 md:py-20 overflow-hidden">
        <div className="container-x max-w-4xl">
          <div className="reveal">
            <h1 className="h-eyebrow font-heading mb-2">SPATIAL JURISDICTIONS & COVERAGE</h1>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy font-heading">
              The Dubai Luxury District Atlas
            </h2>
            <p className="mt-4 text-base sm:text-lg text-ink-soft leading-relaxed font-sans max-w-2xl">
              Homzcare operates rapid mobile engineering units across all 10 premier Dubai sectors.
              Explore community property archetypes, top requested smart upgrades, and developer
              gate pass accreditations.
            </p>
          </div>
        </div>
      </section>

      {/* Main District Atlas Section */}
      <section className="section bg-white overflow-hidden">
        <div className="container-x">
          <AreasClient areas={areas} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
