import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { HiArrowRight } from "react-icons/hi2";
import { siteConfig } from "@/lib/site-config";
import { EditorialTeamMosaic } from "@/components/about/EditorialTeamMosaic";
import { IdentityVisionValues } from "@/components/about/IdentityVisionValues";
import {
  JsonLd,
  breadcrumbSchema,
  localBusinessSchema,
  organizationSchema,
} from "@/components/json-ld";

export const metadata: Metadata = {
  title: "About Us | Licensed Technical Services in Dubai",
  description:
    "Homzcare (HomeCare Dubai) is a licensed technical services company providing AC maintenance, residential deep cleaning, smart home automation, CCTV security, and property maintenance across Palm Jumeirah, Dubai Springs, and all Dubai communities.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Licensed Technical Services in Dubai",
    description:
      "Licensed AC maintenance, residential cleaning, smart home automation, CCTV surveillance, and property maintenance across Palm Jumeirah, Dubai Springs, and Dubai.",
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "About Us | Homzcare Dubai Licensed Technical Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Licensed Technical Services in Dubai",
    description:
      "Licensed AC maintenance, residential cleaning, smart home automation, CCTV security, and property maintenance in Dubai.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#10254D] font-raleway">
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
          1) FULL-BLEED ATMOSPHERIC HERO BANNER
          ========================================================================= */}
      <section className="relative overflow-hidden bg-[#08152C] text-white min-h-[380px] sm:min-h-[450px] lg:min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/generated/hero-blog.jpg"
            alt="Luxury private Dubai villa serviced by Homzcare Technical Services"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-[1.03]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#08152C]/50 via-[#0A1B38]/60 to-[#061124]/95"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 container-x text-center py-16 sm:py-20">
          <h1 className="hero-reveal font-newsreader text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold text-white tracking-[-0.025em] leading-[1.06] max-w-4xl mx-auto drop-shadow-md">
            Engineering Smarter Villas.
            <br />
            Caring for Dubai Homes.
          </h1>
          <p className="hero-reveal anim-delay-150 mt-6 font-epilogue text-base sm:text-xl lg:text-[21px] text-[#DCEBFA] max-w-2xl mx-auto leading-[1.6]">
            DED-licensed AC maintenance, villa deep cleaning, smart home automation, SIRA-aligned
            security, and 24/7 technical care exclusively for private villas in Dubai.
          </p>
        </div>
      </section>

      {/* =========================================================================
          2) "OUR STORY" SECTION WITH STAGGERED 3-CAPSULE PHOTO TRIO
          ========================================================================= */}
      <section
        aria-label="Our Story"
        className="relative bg-white py-16 sm:py-24 lg:py-28 overflow-hidden"
      >
        <div className="relative z-10 container-x">
          <div className="reveal flex flex-col items-center mb-12 sm:mb-16">
            <h2 className="font-bitter text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#10254D] tracking-tight leading-[1.08]">
              Our Story
            </h2>
          </div>

          {/* Row 1: Story Copy Left, Photo Collage Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center max-w-[1100px] mx-auto">
            <div className="reveal-left lg:col-span-6 flex flex-col items-start text-left px-2 sm:px-4">
              <p className="font-raleway text-base sm:text-lg lg:text-[18.5px] font-normal text-[#10254D] leading-[1.72] max-w-[540px]">
                Built exclusively around private villas in Dubai, Homzcare connects homeowners
                directly with DED-licensed engineers and technical specialists rather than rotating
                third-party contractors. Every system inside a large villa, from inverter AC units
                and concealed ductwork to DEWA-compliant electrical boards, plumbing networks, and
                water tanks, demands technicians who understand how these systems work together in
                Dubai&apos;s heat. Alongside preventative maintenance, we design and install smart
                home automation and SIRA-aligned CCTV security tailored to each property&apos;s
                layout, keeping villas cooler, safer, and dependable all year.
              </p>

              <div className="mt-8">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2.5 bg-[#E3F0FC] hover:bg-[#CFE4F9] text-[#1557A0] hover:text-[#10254D] border border-[#8CBCEB] hover:border-[#5C9FE0] font-raleway text-[15px] font-medium px-6 py-3 rounded-[10px] transition-colors duration-200"
                >
                  <span>Discover Our Services</span>
                  <HiArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Organic Framed Photo (Matches reference: single hands-on photo + offset soft blue shape) */}
            <div className="reveal-right delay-100 lg:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square mx-auto transition-transform duration-500 hover:-translate-y-1">
                <div
                  aria-hidden="true"
                  className="absolute -top-5 -left-5 right-1 bottom-0 rounded-[60%_40%_50%_50%/45%_55%_45%_55%] bg-[#E4EEFC] -rotate-6"
                />
                <div className="relative z-10 w-full h-full overflow-hidden rounded-[52%_48%_46%_54%/50%_46%_54%_50%]">
                  <Image
                    src="/generated/svc-ac.jpg"
                    alt="Homzcare technician diagnosing an air conditioning circuit board with digital pressure gauges"
                    fill
                    sizes="(max-width: 640px) 90vw, 400px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Photo Left, Story Copy Right */}
          <div className="mt-16 sm:mt-20 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center max-w-[1100px] mx-auto">
            {/* Left Organic Framed Photo (Matches reference: single planning photo + offset soft blue shape) */}
            <div className="reveal-left delay-100 order-2 lg:order-1 lg:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square mx-auto transition-transform duration-500 hover:-translate-y-1">
                <div
                  aria-hidden="true"
                  className="absolute -top-5 -right-5 left-1 bottom-0 rounded-[40%_60%_48%_52%/52%_45%_55%_48%] bg-[#E4EEFC] rotate-6"
                />
                <div className="relative z-10 w-full h-full overflow-hidden rounded-[48%_52%_54%_46%/48%_54%_46%_52%]">
                  <Image
                    src="/why/poster-plan.jpg"
                    alt="Floor plan, inspection level, safety helmet, and keys prepared before Homzcare maintenance work"
                    fill
                    sizes="(max-width: 640px) 90vw, 400px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="reveal-right order-1 lg:order-2 lg:col-span-6 flex flex-col items-start text-left px-2 sm:px-4">
              <p className="font-raleway text-base sm:text-lg lg:text-[18.5px] font-normal text-[#10254D] leading-[1.72] max-w-[540px]">
                We founded Homzcare to fix the parts of home maintenance that frustrate villa
                owners most: vague arrival windows, surprise invoices, and messy jobs left behind.
                Before any tool comes out, our lead technician inspects the fault on site, sends a
                fixed itemized written quote for approval, and messages you on WhatsApp before the
                van arrives. Work is carried out with floor and furniture protection, tested
                jointly with you at handover, and backed by a 14-day workmanship warranty plus 24/7
                emergency dispatch within 30 to 45 minutes.
              </p>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 bg-[#E3F0FC] hover:bg-[#CFE4F9] text-[#1557A0] hover:text-[#10254D] border border-[#8CBCEB] hover:border-[#5C9FE0] font-raleway text-[15px] font-medium px-6 py-3 rounded-[10px] transition-colors duration-200"
                >
                  <span>Request Written Quote</span>
                  <HiArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3) "OUR IDENTITY, VISION AND VALUES" OVERLAPPING STACK
          ========================================================================= */}
      <IdentityVisionValues />

      {/* =========================================================================
          4) "OUR TEAM" CIRCULAR PORTRAITS ON SEAMLESS ICE BAND
          ========================================================================= */}
      <EditorialTeamMosaic />

      {/* =========================================================================
          5) HOMZCARE VILLA COMMUNITIES & DIRECT DISPATCH CLOSING STRIP
          ========================================================================= */}
      <section
        aria-label="Dubai Villa Communities and Direct Contact"
        className="bg-white border-t border-[#C8DCF2] py-14 sm:py-20"
      >
        <div className="reveal container-x max-w-[1040px] mx-auto text-center">
          <h2 className="font-bitter text-2xl sm:text-3xl lg:text-4xl font-bold text-[#10254D] tracking-tight">
            Serving Dubai&apos;s Premier Villa Communities
          </h2>
          <p className="mt-3 font-raleway text-sm sm:text-base text-[#475E82] max-w-2xl mx-auto leading-relaxed">
            Talk directly to a certified technician for written estimates, scheduled AC care, or
            24/7 emergency dispatch across{" "}
            {siteConfig.serviceAreas
              .map((area) =>
                area.replace(/\s*\(JBR\)\s*/g, "").replace(/^Al Barsha$/, "Al Barsha Villas")
              )
              .join(", ")}
            .
          </p>

          {/* Actions: Contact Us button + clean link to Areas We Serve */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 bg-[#E3F0FC] hover:bg-[#CFE4F9] text-[#1557A0] hover:text-[#10254D] border border-[#8CBCEB] hover:border-[#5C9FE0] font-raleway text-[15px] sm:text-base font-medium px-8 py-3.5 rounded-[10px] transition-colors duration-200"
            >
              <span>Contact Us</span>
              <HiArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/areas-we-serve"
              className="group inline-flex items-center gap-2 font-raleway text-[15px] sm:text-base font-medium text-[#1557A0] hover:text-[#10254D] border-b border-[#8CBCEB] hover:border-[#10254D] pb-0.5 transition-colors duration-200"
            >
              <span>Check Areas We Serve</span>
              <HiArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
