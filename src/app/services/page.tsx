import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data";
import { CTASection } from "@/components/sections";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { ServicesClient } from "./services-client";

export const metadata: Metadata = {
  title: "Engineering Services | Smart Home, SIRA CCTV, HVAC & Property Solutions Dubai",
  description:
    "Comprehensive technical services architecture across Dubai: KNX/Lutron smart lighting, SIRA-certified 4K CCTV, biometric access control, VRF/Chiller AC engineering, and 24/7 maintenance support.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Services", url: `${siteConfig.url}/services` },
          ]),
        ]}
      />

      {/* Editorial Header */}
      <section className="bg-soft border-b border-line/60 py-14 md:py-20 overflow-hidden">
        <div className="container-x max-w-4xl">
          <div className="reveal">
            <h1 className="h-eyebrow font-heading mb-2">TECHNICAL ENGINEERING ARCHITECTURE</h1>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy font-heading">
              Integrated Smart Systems & Property Infrastructure
            </h2>
            <p className="mt-4 text-base sm:text-lg text-ink-soft leading-relaxed font-sans max-w-2xl">
              Homzcare engineers, installs, and maintains mission-critical property systems under
              one roof in Dubai. From SIRA-compliant security and whole-home IoT automation to
              chiller AC optimization and 24/7 technical concierge.
            </p>
          </div>
        </div>
      </section>

      {/* Main Architectural Dossier Section */}
      <section className="section bg-white overflow-hidden">
        <div className="container-x">
          <ServicesClient services={services} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
