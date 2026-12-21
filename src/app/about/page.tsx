import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { EditorialTeamMosaic } from "@/components/about/EditorialTeamMosaic";
import { JsonLd, breadcrumbSchema, localBusinessSchema, organizationSchema } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "About Us - Licensed Technical Services in Dubai",
  description:
    "Homzcare (HomeCare Dubai) is a licensed technical services company providing AC maintenance, residential deep cleaning, smart home automation, CCTV security, and property maintenance across Palm Jumeirah, Dubai Springs, and all Dubai communities.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us - Licensed Technical Services in Dubai",
    description:
      "Licensed AC maintenance, residential cleaning, smart home automation, CCTV surveillance, and property maintenance across Palm Jumeirah, Dubai Springs, and Dubai.",
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "About Us - Homzcare Dubai Licensed Technical Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us - Licensed Technical Services in Dubai",
    description:
      "Licensed AC maintenance, residential cleaning, smart home automation, CCTV security, and property maintenance in Dubai.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};




// Highlight cards positioned below the mid-page CTA banner
const serviceHighlights = [
  {
    title: "Smart Home and Automation",
    description: "Lighting, climate, curtains, and scenes designed for comfort and control.",
    badge: "Automation",
  },
  {
    title: "Security and Access",
    description: "CCTV, video doorbells, and access control aligned with local requirements.",
    badge: "SIRA Aligned",
  },
  {
    title: "Maintenance and Cleaning Care",
    description: "AC maintenance, residential deep cleaning, electrical, plumbing, and handyman support across Dubai.",
    badge: "DEWA Compliant",
  },
];

// Trust stats row (Option A: non-numeric verified trust metrics)
const trustStats = [
  {
    title: "Licensed in Dubai",
    label: "Registered Technical Services",
    code: "DED Dubai",
  },
  {
    title: "DEWA-Compliant",
    label: "Certified Electrical Practices",
    code: "DEWA Standards",
  },
  {
    title: "SIRA-Aligned",
    label: "CCTV & Security Installations",
    code: "SIRA Guidelines",
  },
  {
    title: "24/7 Support",
    label: "Emergency & Scheduled Dispatch",
    code: "Dubai-Wide",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-transparent">
      {/* Structured Data */}
      <JsonLd
        data={[
          organizationSchema(),
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "About Us", url: `${siteConfig.url}/about` },
          ]),
        ]}
      />

      {/* =========================================================================
          1) HERO BANNER (TOP)
          Full-bleed background image with cinematic gradient overlay (matching other pages)
          ========================================================================= */}
      <section className="relative overflow-hidden bg-[#07152B] text-white py-12 sm:py-16 lg:py-20 min-h-[340px] sm:min-h-[380px] flex items-center border-b border-line/70">
        {/* Background Image with Cinematic Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80&auto=format&fit=crop"
            alt="HomzCare Dubai Smart Home Technical Services"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center transform scale-105"
          />
          {/* Directional gradient overlay: Deep contrast on left for typography, transparent on right */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#061224]/96 via-[#0A1E3A]/82 to-[#0E274D]/40"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#061224]/70"
            aria-hidden="true"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container-x">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-heading text-white tracking-tight leading-[1.08] mb-4 drop-shadow-md">
              About Us
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-200/95 font-sans font-normal leading-relaxed max-w-2xl drop-shadow-xs">
              Licensed AC maintenance, residential and deep cleaning, smart home automation, SIRA CCTV security, and property care across Palm Jumeirah, Dubai Springs, and all Dubai communities.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2) SPLIT “WHO WE ARE” SECTION (Image Left, Text Right)
          Matching Reference: Image card with backdrop accent & floating quote card
          ========================================================================= */}
      <section className="py-20 sm:py-28 lg:py-32 border-b border-line/70">
        <div className="container-x">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Organic layered blob image block */}
            <div className="lg:col-span-5 relative flex items-center justify-center py-6">
              <div className="relative w-full max-w-[440px] aspect-square">
                {/* Soft offset organic backdrop blob */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 scale-[1.05] -translate-x-2 -translate-y-2 bg-[#E6ECFA] pointer-events-none"
                  style={{
                    borderRadius: "46% 54% 62% 38% / 44% 56% 44% 56%",
                  }}
                />

                {/* Main photo clipped into organic blob shape */}
                <div
                  className="relative w-full h-full overflow-hidden bg-slate-100 shadow-[0_18px_40px_-18px_rgba(27,58,107,0.2)] z-10"
                  style={{
                    borderRadius: "60% 40% 48% 52% / 54% 60% 40% 46%",
                  }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1000&q=80&auto=format&fit=crop"
                    alt="Architectural engineering blueprint plans, measurement tools, and precision technical schematics"
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Right: Text Content */}
            <div className="lg:col-span-7 space-y-6 lg:pl-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-navy tracking-tight leading-tight">
                Technical services built around trust, safety, and compliance.
              </h2>
              <div className="space-y-4 text-slate-600 font-sans text-sm sm:text-base leading-relaxed">
                <p>
                  Homzcare (HomeCare Dubai) is a licensed technical services company focused exclusively on private villas in Dubai. We deliver AC maintenance and duct cleaning, villa deep cleaning, smart home automation, CCTV surveillance, access control, electrical, plumbing, and ongoing maintenance across Dubai Springs, Jumeirah Golf Estates, Jumeirah Beach Residence, Dubai Hills Estate, Al Barsha Villas, and Palm Jumeirah.
                </p>
                <p>
                  Every assignment is conducted with strict operational discipline: written estimates detailing all parts and labor, guaranteed arrival windows, and direct communication with certified specialists, not salespeople.
                </p>
              </div>

              {/* Two sub-sections like the reference */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-line/70">
                {/* Sub-section 1: Licensed and compliant */}
                <div className="space-y-2">
                  <h3 className="text-navy font-bold font-heading text-base">Licensed and compliant</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                    DEWA-compliant electrical practices handled exclusively by qualified technicians. SIRA-aligned CCTV and security installations with safety-first documentation.
                  </p>
                </div>

                {/* Sub-section 2: Built for private villas */}
                <div className="space-y-2">
                  <h3 className="text-navy font-bold font-heading text-base">Built exclusively for Dubai villas</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                    Engineered solutions tailored strictly for independent and community villas across Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha, and Palm Jumeirah.
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4">
                <Link
                  href="/services"
                  className="btn btn-primary text-xs sm:text-sm font-bold font-heading uppercase tracking-wider px-7 py-3.5 rounded-none shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center"
                >
                  Explore our services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3) STATS STRIP (Option A: Non-numeric truthful trust stats)
          Matching Reference: Horizontal row with clean vertical dividers
          ========================================================================= */}
      <section className="py-12 sm:py-16 bg-transparent border-b border-line/80">
        <div className="container-x">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line/80">
            {trustStats.map((stat, idx) => (
              <div
                key={stat.title}
                className={`p-6 sm:px-8 text-center flex flex-col items-center justify-center ${
                  idx > 1 ? "pt-6 sm:pt-6" : ""
                }`}
              >
                <span className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading text-navy tracking-tight mb-1">
                  {stat.title}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-600 font-sans">
                  {stat.label}
                </span>
                <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-green font-heading">
                  {stat.code}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4 & 5) MID-PAGE CTA BANNER & THREE HIGHLIGHT CARDS
          Matching Reference: Large full-width image CTA with 3 highlight cards overlapping
          ========================================================================= */}
      <section className="relative w-full bg-navy-dark text-white pt-20 sm:pt-28 pb-32 sm:pb-40 overflow-hidden">
        {/* Full-width background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80&auto=format&fit=crop"
            alt="Modern Dubai residence interior with architectural smart ambient lighting"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy/85 to-navy-dark/90" />
        </div>

        {/* CTA Content */}
        <div className="relative z-10 container-x text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight leading-tight mb-5">
            Make your home safer, smarter, and easier to manage.
          </h2>
          <p className="text-sm sm:text-base text-slate-200 font-sans max-w-xl mx-auto leading-relaxed mb-8">
            Talk to a technician and receive a written estimate with a confirmed arrival window.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="btn btn-primary text-xs sm:text-sm font-bold font-heading uppercase tracking-wider px-8 py-3.5 rounded-none shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
            >
              Get a Free Quote
            </Link>
            <a
              href={`tel:${siteConfig.phone.primary}`}
              className="btn btn-white text-xs sm:text-sm font-bold font-heading uppercase tracking-wider px-8 py-3.5 rounded-none shadow-lg hover:shadow-xl transition-all w-full sm:w-auto inline-flex items-center justify-center"
            >
              Call now ({siteConfig.phone.primaryDisplay})
            </a>
          </div>
        </div>
      </section>

      {/* 5) THREE HIGHLIGHT CARDS (Overlapping the CTA Banner like reference) */}
      <section className="relative z-20 -mt-16 sm:-mt-20 container-x mb-20 sm:mb-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {serviceHighlights.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 sm:p-7 border border-line shadow-lg hover:shadow-xl hover:border-slate-300 transition-all duration-300 rounded-none"
            >
              <span className="text-[10px] font-bold font-heading uppercase tracking-widest text-green block mb-1.5">
                {item.badge}
              </span>
              <h3 className="text-base sm:text-lg font-bold font-heading text-navy mb-2 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          6) TEAM SECTION (Editorial Slanted Parallelogram Mosaic)
          ========================================================================= */}
      <EditorialTeamMosaic />
    </div>
  );
}
