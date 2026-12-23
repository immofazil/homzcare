import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { HiCheck, HiOutlinePhone } from "react-icons/hi2";

export const metadata: Metadata = {
  title: "Services - AC Maintenance, Cleaning and Smart Home Solutions",
  description:
    "Explore Homzcare's 7 licensed technical services in Dubai: AC maintenance and duct cleaning, residential deep cleaning, smart home automation, CCTV surveillance, smart lighting, access control, and 24/7 maintenance across Palm Jumeirah and Dubai Springs.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services - AC Maintenance, Cleaning and Smart Home Solutions",
    description:
      "Licensed AC maintenance, residential and deep cleaning, smart home automation, CCTV surveillance, and 24/7 property care across Palm Jumeirah, Dubai Springs, and Dubai.",
    url: `${siteConfig.url}/services`,
    siteName: siteConfig.name,
    images: [{ url: `${siteConfig.url}/og-image.jpg`, width: 1200, height: 630, alt: "Homzcare Technical Services Dubai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services - AC Maintenance, Cleaning and Smart Home Solutions",
    description:
      "Licensed AC maintenance, residential cleaning, smart home automation, and CCTV security across Dubai.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

const SERVICES_CARDS = [
  {
    title: "CCTV & Surveillance",
    slug: "cctv-surveillance",
    description: "Cameras, NVR setup, remote viewing, and system maintenance.",
    bg: "#2E8CE6",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&q=80&auto=format&fit=crop",
    alt: "CCTV security cameras installation in Dubai",
  },
  {
    title: "Smart Lighting",
    slug: "smart-lighting",
    description: "Dimming, scenes, schedules, and intelligent control.",
    bg: "#EC572E",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80&auto=format&fit=crop",
    alt: "Architectural smart lighting lamp and fixture",
  },
  {
    title: "Access Control",
    slug: "access-control",
    description: "Smart locks, RFID, biometric access, and door entry systems.",
    bg: "#33B20C",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80&auto=format&fit=crop",
    alt: "Smart lock and mobile access control system",
  },
  {
    title: "Home Automation",
    slug: "home-automation",
    description: "Integrated control for lighting, climate, curtains, and security.",
    bg: "#E87E24",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80&auto=format&fit=crop",
    alt: "Modern living room integrated with smart home automation",
  },
  {
    title: "AC & Energy Management",
    slug: "ac-energy-management",
    description: "Thermostats, servicing support, and efficiency optimization.",
    bg: "#33B20C",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80&auto=format&fit=crop",
    alt: "Technician servicing air conditioning and electrical panel",
  },
  {
    title: "Audio & Video Solutions",
    slug: "audio-video-solutions",
    description: "Multi-room audio, home cinema, and structured wiring.",
    bg: "#2E8CE6",
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&q=80&auto=format&fit=crop",
    alt: "Home cinema audio and video entertainment wall",
  },
  {
    title: "Maintenance & Support",
    slug: "maintenance-support",
    description: "Planned maintenance, priority callouts, and reliable follow-ups.",
    bg: "#E95432",
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=800&q=80&auto=format&fit=crop",
    alt: "Precision screwdriver kit and maintenance tools",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Services", url: `${siteConfig.url}/services` },
          ]),
        ]}
      />

      {/* 1) Hero Banner */}
      <section className="relative overflow-hidden bg-navy text-white py-14 sm:py-18 lg:py-22 min-h-[290px] sm:min-h-[340px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80&auto=format&fit=crop"
            alt="Modern Dubai residence exterior maintained by Homzcare"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#102B5C]/78" aria-hidden="true" />
        </div>

        <div className="relative z-10 container-x text-center max-w-2xl mx-auto">
          <h1 className="hero-reveal text-4xl sm:text-5xl md:text-[54px] font-black font-heading text-white tracking-tight leading-tight">
            Services
          </h1>
          <p className="hero-reveal anim-delay-150 mt-3 text-base sm:text-lg text-slate-100/95 font-sans leading-relaxed">
            Smart home and property maintenance services exclusively for Dubai villas.
          </p>
        </div>
      </section>

      {/* 2) Intro Split Section with Brush-Masked Technician Image */}
      <section className="py-16 sm:py-24 bg-white border-b border-line/60">
        <div className="container-x">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="reveal-left lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black font-heading text-navy tracking-tight leading-[1.12]">
                Integrated services for smarter, safer homes.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
                Homzcare delivers licensed smart home automation, CCTV surveillance, access control, low-voltage networking, AC servicing, villa cleaning, and ongoing maintenance exclusively for private villas in Dubai Springs, Jumeirah Golf Estates, Jumeirah Beach Residence, Dubai Hills Estate, Al Barsha, and Palm Jumeirah. Every assignment is carried out by certified technicians with transparent written estimates, confirmed arrival windows, and thorough testing.
              </p>

              <ul className="space-y-3 pt-1">
                <li className="flex items-center gap-3">
                  <span
                    className="w-5 h-5 rounded-full bg-[#1F7A35] flex items-center justify-center text-white shrink-0"
                    aria-hidden="true"
                  >
                    <HiCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700">
                    Licensed technicians and <strong className="font-bold text-slate-900">safety-first work practices</strong>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span
                    className="w-5 h-5 rounded-full bg-[#1F7A35] flex items-center justify-center text-white shrink-0"
                    aria-hidden="true"
                  >
                    <HiCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700">
                    Clear scopes and <strong className="font-bold text-slate-900">written estimates before work begins</strong>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span
                    className="w-5 h-5 rounded-full bg-[#1F7A35] flex items-center justify-center text-white shrink-0"
                    aria-hidden="true"
                  >
                    <HiCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700">
                    Clean finishing and <strong className="font-bold text-slate-900">practical handover guidance</strong>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span
                    className="w-5 h-5 rounded-full bg-[#1F7A35] flex items-center justify-center text-white shrink-0"
                    aria-hidden="true"
                  >
                    <HiCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700">
                    Support available for <strong className="font-bold text-slate-900">urgent issues and planned maintenance</strong>
                  </span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-3">
                <Link
                  href="/contact"
                  className="btn btn-primary inline-flex items-center justify-center text-xs sm:text-sm font-bold uppercase tracking-wider px-7 py-3.5 rounded-[10px] shadow-sm"
                >
                  Get a Free Quote
                </Link>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-navy hover:text-[#1F7A35] transition-colors py-2 tabular-nums"
                >
                  <HiOutlinePhone className="w-4 h-4" aria-hidden="true" />
                  <span>Call now ({siteConfig.phone.primaryDisplay})</span>
                </a>
              </div>
            </div>

            <div className="reveal-right delay-100 lg:col-span-6 flex items-center justify-center">
              <div
                className="relative w-full max-w-[460px] aspect-square overflow-hidden bg-slate-100"
                style={{
                  maskImage: "url('/brush-mask.png')",
                  WebkitMaskImage: "url('/brush-mask.png')",
                  maskSize: "contain",
                  WebkitMaskSize: "contain",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskPosition: "center",
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&q=80&auto=format&fit=crop"
                  alt="Homzcare technician inspecting an electrical panel in Dubai"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3) 3 + 3 + 1 Pop-Out Colored Service Cards */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="container-x">
          <div className="reveal text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black font-heading text-navy tracking-tight leading-[1.15]">
              Core Specialized Services You Can Trust
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 font-sans leading-relaxed max-w-2xl mx-auto">
              Choose the service you need. Focused exclusively on private villas across Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha, and Palm Jumeirah.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20 max-w-6xl mx-auto">
            {SERVICES_CARDS.map((service, index) => {
              const delays = ["delay-75", "delay-150", "delay-200", "delay-75", "delay-150", "delay-200", "delay-150"];
              return (
              <article
                key={service.slug}
                className={`reveal ${delays[index] ?? ""} group relative flex flex-col pt-8 ${
                  index === 6 ? "md:col-span-2 lg:col-span-1 lg:col-start-2" : ""
                }`}
              >
                <div
                  className="relative flex flex-col justify-between h-full rounded-2xl px-6 pb-8 pt-0 text-center text-white transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl"
                  style={{ backgroundColor: service.bg }}
                >
                  {/* Pop-out photo extending above top edge of colored card */}
                  <Link
                    href={`/services/${service.slug}`}
                    className="relative block -mt-12 mx-auto w-[92%] aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 shadow-lg"
                  >
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 320px"
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  <div className="mt-6 flex-1 flex flex-col items-center">
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-white leading-snug">
                      <Link href={`/services/${service.slug}`} className="hover:underline">
                        {service.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-white/95 font-sans leading-relaxed max-w-[260px]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center justify-center bg-[#10254D] hover:bg-[#0B1936] text-white text-[11px] font-bold uppercase tracking-wider px-7 py-3 rounded-[10px] transition-all duration-200 hover:-translate-y-0.5 shadow-xs"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
