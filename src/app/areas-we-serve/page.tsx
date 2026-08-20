import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { areas } from "@/lib/data";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { CTASection, AreaLinks } from "@/components/sections";
import { LeadForm } from "@/components/lead-form";

export const metadata: Metadata = {
  title: "Areas We Serve | Smart Home & Maintenance Across Dubai",
  description:
    "Homzcare serves all major Dubai communities: Dubai Marina, Downtown, Business Bay, JBR, JLT, Deira, Bur Dubai, Al Barsha, and Dubai Hills.",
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

      <section className="bg-soft border-b border-line overflow-hidden">
        <div className="container-x py-14 md:py-20">
          <div className="max-w-3xl">
            <h1 className="reveal h-eyebrow">Areas We Serve</h1>
            <h2 className="reveal delay-100 h-title">Smart home and maintenance services across all of Dubai</h2>
            <p className="reveal delay-200 h-sub mt-4">
              Pick your community for local service details, response times, and the most common
              jobs in your area.
            </p>
          </div>
          <div className="reveal delay-300 mt-8">
            <AreaLinks />
          </div>
        </div>
      </section>

      <section className="section bg-white overflow-hidden">
        <div className="container-x">
          <h2 className="reveal h-title">All areas we cover</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            {areas.map((a, idx) => (
              <div
                key={a.slug}
                className={`reveal delay-${((idx % 3) + 1) * 100} card flex flex-col h-full hover:border-green/50 transition-colors`}
              >
                <h3 className="text-[18px] font-bold text-navy">{a.name}</h3>
                <p className="text-sm text-ink-soft mt-2 flex-1">{a.description}</p>
                <div className="mt-3 text-[12px] text-ink-mute">Near {a.landmark}</div>
                <div className="mt-4 pt-3 border-t border-line/60 flex items-center justify-between text-xs text-green font-semibold">
                  <span>✓ Same-day service available</span>
                  <span>Licensed team</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft overflow-hidden">
        <div className="container-x grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="reveal h-title">Same-day service, anywhere in Dubai</h2>
            <p className="reveal delay-100 h-sub mt-3">
              Our technicians cover all listed communities with same-day slots. Tell us your
              area and we confirm timing.
            </p>
          </div>
          <div className="reveal delay-200">
            <LeadForm variant="callback" source="areas" />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
