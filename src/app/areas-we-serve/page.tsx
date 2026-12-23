import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { AreaCard, type AreaItemData } from "@/components/area-card";
import { HiOutlineArrowRight } from "react-icons/hi2";

export const metadata: Metadata = {
  title: "Villa Areas We Serve Across Dubai",
  description:
    "Homzcare (HomeCare Dubai) focuses exclusively on private villas, delivering licensed AC maintenance, villa deep cleaning, smart home automation, and SIRA CCTV security in Dubai Springs, Jumeirah Golf Estates, Jumeirah Beach Residence (JBR), Dubai Hills Estate, Al Barsha Villas, and Palm Jumeirah.",
  alternates: { canonical: "/areas-we-serve" },
  openGraph: {
    title: "Villa Areas We Serve Across Dubai",
    description:
      "Same-day AC maintenance, villa deep cleaning, and smart home services exclusively for villas in Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha, and Palm Jumeirah.",
    url: `${siteConfig.url}/areas-we-serve`,
    siteName: siteConfig.name,
    images: [{ url: `${siteConfig.url}/og-image.jpg`, width: 1200, height: 630, alt: "Homzcare Dubai Villa Service Coverage" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Villa Areas We Serve Across Dubai",
    description:
      "Dedicated villa AC maintenance, deep cleaning, and smart home services in Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha, and Palm Jumeirah.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

const DUBAI_VILLA_AREAS: AreaItemData[] = [
  {
    name: "Dubai Springs",
    descriptor: "Family villas only",
    description:
      "Dedicated AC maintenance, coil and duct cleaning, villa deep cleaning, water tank sanitization, and smart home upgrades near Springs Souk.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop",
    alt: "Dubai Springs family villas and landscaped community",
  },
  {
    name: "Jumeirah Golf Estates",
    descriptor: "Golf estate villas only",
    description:
      "Full-villa AC servicing, perimeter CCTV security, deep cleaning, electrical safety checks, and scheduled Annual Maintenance Contracts across the golf estates.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80&auto=format&fit=crop",
    alt: "Jumeirah Golf Estates private luxury villas",
  },
  {
    name: "Jumeirah Beach Residence (JBR)",
    descriptor: "Coastal villas only",
    description:
      "Anti-corrosion AC servicing built for sea humidity, keyless smart locks, villa deep cleaning, and weatherproof outdoor electrical support.",
    image:
      "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1200&q=80&auto=format&fit=crop",
    alt: "Jumeirah Beach Residence coastal district in Dubai",
  },
  {
    name: "Dubai Hills Estate",
    descriptor: "Modern luxury villas only",
    description:
      "Perimeter SIRA-aligned security cameras, smart irrigation and lighting controls, AC maintenance, and annual villa maintenance care.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop",
    alt: "Dubai Hills Estate contemporary luxury villa architecture",
  },
  {
    name: "Al Barsha Villas",
    descriptor: "Independent Al Barsha villas only",
    description:
      "Multi-zone AC duct sanitization, DEWA-compliant power balancing, water tank cleaning, and emergency maintenance strictly for independent Al Barsha villas.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80&auto=format&fit=crop",
    alt: "Al Barsha independent family villa and landscaped entrance",
  },
  {
    name: "Palm Jumeirah",
    descriptor: "Signature beachfront villas only",
    description:
      "Beachfront frond villa automation, AC maintenance and duct cleaning, villa deep cleaning, and whole-villa CCTV installations.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80&auto=format&fit=crop",
    alt: "Palm Jumeirah luxury beachfront villa and private waterfront",
  },
];

export default function AreasPage() {
  return (
    <div className="min-h-screen bg-transparent">
      {/* Structured Data */}
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Areas We Serve", url: `${siteConfig.url}/areas-we-serve` },
          ]),
        ]}
      />

      {/* 1) Hero Banner */}
      <section className="relative overflow-hidden bg-navy text-white py-12 sm:py-16 lg:py-20 min-h-[320px] sm:min-h-[360px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80&auto=format&fit=crop"
            alt="Private luxury villas in Dubai served by Homzcare"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-navy-dark/80" aria-hidden="true" />
        </div>

        <div className="relative z-10 container-x text-center max-w-3xl mx-auto">
          <h1 className="hero-reveal text-4xl sm:text-5xl md:text-6xl font-black font-heading text-white tracking-tight leading-tight mb-3">
            Villa Areas We Serve in Dubai
          </h1>
          <p className="hero-reveal anim-delay-150 text-base sm:text-lg md:text-xl text-slate-200 font-sans leading-relaxed max-w-2xl mx-auto">
            Dedicated exclusively to private villas across Dubai Springs, Jumeirah Golf Estates, Jumeirah Beach Residence, Dubai Hills Estate, Al Barsha, and Palm Jumeirah.
          </p>
        </div>
      </section>

      {/* 2) Villa Communities Grid */}
      <section className="py-10 sm:py-12 md:py-14 bg-[#F4F7FC]">
        <div className="container-x">
          <div className="reveal text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-navy tracking-tight leading-tight mb-3">
              Exclusive Coverage for <span className="text-[#1557A0] block sm:inline">Dubai Villas</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed max-w-2xl mx-auto">
              We focus strictly on villas so our technicians carry the right equipment for multi-zone AC systems, private gardens, water tanks, and full-villa security. We do not service apartments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {DUBAI_VILLA_AREAS.map((area, idx) => (
              <div key={area.name} className={`reveal ${idx % 2 === 1 ? "delay-100" : ""}`}>
                <AreaCard area={area} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3) Contact CTA Strip */}
      <section className="bg-white py-10 sm:py-12 md:py-14">
        <div className="reveal container-x text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading text-navy tracking-tight mb-3">
            Own a villa in one of these communities?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed mb-8 max-w-lg mx-auto">
            Message us on WhatsApp or call our dispatch team to book a same-day villa visit.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="btn btn-primary text-xs sm:text-sm font-bold uppercase tracking-wider px-8 py-3.5 rounded-[10px] shadow-md hover:shadow-lg transition-all w-full sm:w-auto"
            >
              Contact Homzcare
            </Link>
            <Link
              href="/services"
              className="group btn btn-outline text-xs sm:text-sm font-bold uppercase tracking-wider px-8 py-3.5 border border-navy/40 text-navy hover:bg-navy hover:text-white transition-all rounded-[10px] w-full sm:w-auto inline-flex items-center justify-center gap-2"
            >
              <span>View all services</span>
              <HiOutlineArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
