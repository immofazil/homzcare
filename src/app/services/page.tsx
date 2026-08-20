import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data";
import { iconByKey } from "@/components/icon-map";
import { CTASection, ServiceTile, OfficialTrustBanner } from "@/components/sections";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { HiOutlineArrowRight } from "react-icons/hi";

export const metadata: Metadata = {
  title: "Services | Smart Home, CCTV, Access Control, AC & Technical Services Dubai",
  description:
    "Explore the 7 core Homzcare services in Dubai: CCTV & Surveillance, Smart Lighting, Access Control, Home Automation, AC & Energy Management, Audio & Video Solutions, and 24/7 Maintenance & Support.",
  alternates: { canonical: "/services" },
};

const coreServicesList = [
  { name: "CCTV & Surveillance", slug: "cctv-surveillance", iconKey: "cctv" },
  { name: "Smart Lighting", slug: "smart-lighting", iconKey: "lighting" },
  { name: "Access Control", slug: "access-control", iconKey: "access" },
  { name: "Home Automation", slug: "home-automation", iconKey: "automation" },
  { name: "AC & Energy", slug: "ac-energy-management", iconKey: "ac" },
  { name: "Audio & Video", slug: "audio-video-solutions", iconKey: "audio-video" },
  { name: "Maintenance & Support", slug: "maintenance-support", iconKey: "maintenance" },
];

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

      <section className="bg-soft border-b border-line overflow-hidden">
        <div className="container-x py-14 md:py-20">
          <div className="max-w-3xl">
            <h1 className="reveal h-eyebrow">Smart Home Technical Services</h1>
            <h2 className="reveal delay-100 h-title">Our 7 Core Specialized Services in Dubai</h2>
            <p className="reveal delay-200 h-sub mt-4">
              Homzcare provides licensed CCTV & surveillance, smart lighting, access control, home automation, AC & energy management, audio & video solutions, and 24/7 maintenance support under one roof across Dubai.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {coreServicesList.map((p, idx) => (
              <Link
                key={p.slug}
                href={`/services/${p.slug}`}
                className={`reveal delay-${(idx + 1) * 75} flex flex-col items-center text-center p-3.5 rounded-xl border border-line bg-white shadow-xs hover:border-green hover:shadow-md transition-all group`}
              >
                <span className="h-11 w-11 inline-flex items-center justify-center rounded-xl bg-navy/5 text-navy text-2xl mb-2 group-hover:bg-navy group-hover:text-white transition-all">
                  {iconByKey(p.iconKey)}
                </span>
                <span className="text-[12.5px] font-bold text-ink group-hover:text-navy leading-snug">{p.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white overflow-hidden">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="reveal h-title">All services, all of Dubai</h2>
            <p className="reveal delay-100 h-sub mt-3 mx-auto">
              Pick a service to see what&apos;s included, how we work, and transparent pricing.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {services.map((s, idx) => (
              <div key={s.slug} className={`reveal delay-${((idx % 4) + 1) * 100}`}>
                <ServiceTile slug={s.slug} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x text-center">
          <h2 className="h-title mx-auto max-w-2xl">Not sure which service you need?</h2>
          <p className="h-sub mt-3 mx-auto max-w-2xl">
            Describe the issue. A specialist recommends the right service and gives a written
            quote.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact" className="btn btn-primary">Get a Free Quote <HiOutlineArrowRight /></Link>
            <Link href="/areas-we-serve" className="btn btn-outline">Browse by area</Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
