import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { LinkedText } from "@/components/LinkedText";
import { AreaCard, type AreaItemData } from "@/components/area-card";
import { HiOutlineArrowRight } from "react-icons/hi2";

export const metadata: Metadata = {
  title: "Villa Service Areas Across 16 Dubai Districts",
  description:
    "Licensed AC maintenance, deep cleaning, smart home automation, and CCTV across 16 Dubai villa communities including Palm Jumeirah and Springs.",
  alternates: { canonical: "/areas-we-serve" },
  openGraph: {
    title: "Villa Service Areas Across 16 Dubai Districts",
    description:
      "Licensed AC maintenance, deep cleaning, smart home automation, and CCTV across 16 Dubai villa communities including Palm Jumeirah and Springs.",
    url: `${siteConfig.url}/areas-we-serve`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/generated/hero-areas.jpg`,
        width: 1344,
        height: 756,
        alt: "Homzcare Dubai Villa Service Areas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Villa Service Areas Across 16 Dubai Districts",
    description:
      "Licensed AC maintenance, deep cleaning, smart home automation, and CCTV across 16 Dubai villa communities including Palm Jumeirah and Springs.",
    images: [`${siteConfig.url}/generated/hero-areas.jpg`],
  },
};

const DUBAI_VILLA_AREAS: AreaItemData[] = [
  {
    name: "Dubai Springs",
    image: "/generated/hero-home.jpg",
    alt: "Dubai Springs family villas and landscaped community",
  },
  {
    name: "Jumeirah Golf Estates",
    image: "/generated/hero-services.jpg",
    alt: "Jumeirah Golf Estates private luxury villas",
  },
  {
    name: "Jumeirah Beach Residence (JBR)",
    image: "/generated/hero-areas.jpg",
    alt: "Jumeirah Beach Residence coastal district in Dubai",
  },
  {
    name: "Dubai Hills Estate",
    image: "/generated/hero-blog.jpg",
    alt: "Dubai Hills Estate contemporary luxury villa architecture",
  },
  {
    name: "Al Barsha Villas",
    image: "/generated/svc-home-automation.jpg",
    alt: "Al Barsha independent family villa and sunlit living space",
  },
  {
    name: "Palm Jumeirah",
    image: "/generated/hero-areas.jpg",
    alt: "Palm Jumeirah luxury beachfront villa and private waterfront",
  },
  {
    name: "Dubai Science Park",
    image: "/generated/hero-services.jpg",
    alt: "Dubai Science Park residential villas and modern neighborhood",
  },
  {
    name: "Emirates Hills",
    image: "/generated/hero-home.jpg",
    alt: "Emirates Hills luxury private villa estate in Dubai",
  },
  {
    name: "The Meadows",
    image: "/generated/hero-blog.jpg",
    alt: "The Meadows lakeside family villas in Dubai",
  },
  {
    name: "The Lakes",
    image: "/generated/svc-smart-lighting.jpg",
    alt: "The Lakes private residential villa community in Dubai",
  },
  {
    name: "Jumeirah Park",
    image: "/generated/hero-services.jpg",
    alt: "Jumeirah Park detached family villas in Dubai",
  },
  {
    name: "Jumeirah Islands",
    image: "/generated/hero-areas.jpg",
    alt: "Jumeirah Islands waterfront villa cluster in Dubai",
  },
  {
    name: "Arabian Ranches",
    image: "/generated/hero-home.jpg",
    alt: "Arabian Ranches private family villa in Dubai",
  },
  {
    name: "Umm Suqeim",
    image: "/generated/svc-audio-video.jpg",
    alt: "Umm Suqeim coastal villa interior in Dubai",
  },
  {
    name: "Jumeirah",
    image: "/generated/svc-cctv.jpg",
    alt: "Jumeirah residential villa entrance in Dubai",
  },
  {
    name: "Al Wasl",
    image: "/generated/hero-blog.jpg",
    alt: "Al Wasl private villa neighborhood in Dubai",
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
            src="/generated/hero-areas.jpg"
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
              <LinkedText
                text="We focus strictly on villas so our technicians carry the right equipment for multi-zone AC systems, private gardens, water tanks, and full-villa security. We do not service apartments."
                links={[
                  { phrase: "multi-zone AC systems", href: "/services/ac-energy-management" },
                  { phrase: "water tanks", href: "/services/maintenance-support" },
                  { phrase: "full-villa security", href: "/services/cctv-surveillance" },
                ]}
              />
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {DUBAI_VILLA_AREAS.map((area, idx) => (
              <div key={area.name} className={`reveal ${idx % 4 === 1 ? "delay-75" : idx % 4 === 2 ? "delay-100" : idx % 4 === 3 ? "delay-150" : ""}`}>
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
