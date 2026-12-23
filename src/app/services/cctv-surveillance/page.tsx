import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import { siteConfig } from "@/lib/site-config";
import {
  JsonLd,
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
  serviceSchema,
} from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import heroImg from "@/assets/images/cctv_villa_hero_1798035530702.jpg";
import { CctvZoneExplorer } from "./CctvZoneExplorer";
import { CctvFaqAccordion, type CctvFaqItem } from "./CctvFaqAccordion";

export const metadata: Metadata = {
  title: "CCTV & Surveillance Installation in Dubai | 4K PoE Villa Security",
  description:
    "Wired 4K PoE CCTV installation for Dubai villas and homes. Concealed Cat6 cabling, IP67 heat-rated cameras, private NVR storage, and encrypted mobile viewing.",
  alternates: { canonical: "/services/cctv-surveillance" },
  openGraph: {
    title: "CCTV & Surveillance Installation in Dubai | Homzcare",
    description:
      "Hardwired 4K PoE CCTV systems engineered for Dubai villas. Concealed cabling, local NVR storage with zero monthly fees, and SIRA-aligned installation.",
    url: `${siteConfig.url}/services/cctv-surveillance`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Homzcare Dubai Villa CCTV and Surveillance Installation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CCTV & Surveillance Installation in Dubai | Homzcare",
    description:
      "Hardwired 4K PoE CCTV systems engineered for Dubai villas with concealed cabling and private NVR storage.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

const HERO_SPECS = [
  { label: "Optical Resolution", value: "4K Ultra HD (8MP)" },
  { label: "Cabling Architecture", value: "Hardwired Cat6 PoE" },
  { label: "Outdoor Rating", value: "IP67 Heat & Dust Sealed" },
  { label: "Local Retention", value: "30 to 90 Days Continuous" },
  { label: "Compliance", value: "Dubai SIRA Aligned" },
];

const EXECUTION_STEPS = [
  {
    step: "01",
    title: "Perimeter & Blind-Spot Audit",
    description:
      "We walk the villa boundary, driveway approach, service gates, and garden access points to map exact camera angles, focal lengths, and privacy masking before quoting.",
  },
  {
    step: "02",
    title: "Concealed Cat6 PoE Routing",
    description:
      "Pure-copper Cat6 cabling is pulled through existing roof voids, false ceilings, and color-matched exterior conduit so no loose wiring mars your limestone or stucco facade.",
  },
  {
    step: "03",
    title: "IP67 Mounting & Optical Alignment",
    description:
      "Heat-rated metal turrets and domes are mounted securely under eaves and soffits, then calibrated for midday glare balance and full-color low-light clarity.",
  },
  {
    step: "04",
    title: "Private NVR & Encrypted App Handover",
    description:
      "We commission your local NVR with surveillance-grade drives, configure encrypted mobile viewing on your phones, and walk you through playback and clip export.",
  },
];

interface CctvPackage {
  name: string;
  property: string;
  price: string;
  cameras: string;
  storage: string;
  retention: string;
  warranty: string;
  whatsappText: string;
}

const CCTV_PACKAGES: CctvPackage[] = [
  {
    name: "4-Camera Townhouse",
    property: "Townhouses & compact villas",
    price: "From AED 1,400",
    cameras: "4x 4K IP67 PoE Cameras",
    storage: "4-Ch NVR + 4TB Surveillance HDD",
    retention: "30 days continuous",
    warranty: "12-month hardware & labor",
    whatsappText:
      "Hello Homzcare, I would like a free quote for the 4-Camera Townhouse CCTV package in Dubai.",
  },
  {
    name: "8-Camera Standalone Villa",
    property: "4 to 5-bedroom detached villas",
    price: "From AED 2,850",
    cameras: "8x 4K IP67 PoE Cameras",
    storage: "8-Ch NVR + 6TB Surveillance HDD",
    retention: "45 days continuous",
    warranty: "12-month hardware & labor",
    whatsappText:
      "Hello Homzcare, I would like a free quote for the 8-Camera Standalone Villa CCTV package in Dubai.",
  },
  {
    name: "12-Camera Full Estate",
    property: "Large corner plots & estates",
    price: "From AED 4,200",
    cameras: "12x 4K IP67 PoE Cameras",
    storage: "16-Ch NVR + 8TB Surveillance HDD",
    retention: "60 days continuous",
    warranty: "12-month hardware & labor",
    whatsappText:
      "Hello Homzcare, I would like a free quote for the 12-Camera Full Estate CCTV package in Dubai.",
  },
];

const CCTV_FAQS: CctvFaqItem[] = [
  {
    q: "Why do you recommend wired Cat6 PoE cameras over wireless cameras for Dubai villas?",
    a: "Thick reinforced concrete walls weaken Wi-Fi signals and Dubai summer temperatures degrade camera batteries quickly. Hardwired pure-copper Cat6 PoE carries both power and uncompressed 4K video on a single concealed cable, giving you continuous recording with zero drop-outs or recharging.",
  },
  {
    q: "Can I view live feeds and recordings on my phone when travelling abroad?",
    a: "Yes. We configure encrypted remote viewing on iOS, Android, and desktop apps directly linked to your private home NVR. You can check live cameras, review motion events, and download clips from anywhere in the world without paying monthly cloud subscriptions.",
  },
  {
    q: "How many days of video footage does the local NVR keep?",
    a: "Standard villa setups record continuously for 30 to 60 days using H.265+ compression on surveillance-grade hard drives. If you require 90 days or longer retention for extended travel, we size the NVR drive bays accordingly during the site quote.",
  },
  {
    q: "Will the installation leave exposed cables or damage finished villa walls?",
    a: "No. Our technicians route cables through ceiling voids, loft spaces, and existing electrical conduits wherever possible. Where external transition points are unavoidable, we use sealed UV-stabilized conduit matched closely to your exterior finish.",
  },
  {
    q: "What warranty and after-sales support come with a Homzcare CCTV installation?",
    a: "Every new installation includes a 12-month warranty covering both the cameras and NVR hardware alongside our installation workmanship. We also maintain and upgrade existing Hikvision, Dahua, Ubiquiti UniFi, and Honeywell systems across Dubai.",
  },
];

const SUPPORTED_BRANDS = [
  "Hikvision",
  "Dahua",
  "Ubiquiti UniFi",
  "Honeywell",
];

export default function CctvSurveillancePage() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    "Hello Homzcare, I would like to request a free CCTV & surveillance quotation for my villa in Dubai."
  )}`;
  const emailUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    "Free CCTV Quotation Request - Homzcare Dubai"
  )}`;

  return (
    <div className="min-h-screen bg-white text-[#10254D] font-sans">
      <JsonLd
        data={[
          localBusinessSchema(),
          serviceSchema(
            "CCTV & Surveillance Installation Dubai",
            "Hardwired 4K PoE CCTV installation, concealed Cat6 cabling, local NVR storage, and encrypted mobile access for Dubai villas and homes.",
            `${siteConfig.url}/services/cctv-surveillance`
          ),
          faqSchema(CCTV_FAQS),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Services", url: `${siteConfig.url}/services` },
            {
              name: "CCTV & Surveillance",
              url: `${siteConfig.url}/services/cctv-surveillance`,
            },
          ]),
        ]}
      />

      {/* =====================================================================
          1. ARCHITECTURAL DARK-NAVY DUSK VILLA HERO
          ===================================================================== */}
      <section className="relative overflow-hidden bg-[#09172E] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImg}
            alt="Modern Dubai limestone villa at dusk with discreet soffit-mounted CCTV camera"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#09172E]/94 via-[#10254D]/84 to-[#09172E]/78"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 container-x max-w-6xl mx-auto py-16 sm:py-20 lg:py-24">
          {/* Quiet Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs sm:text-[13px] font-medium text-slate-300"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="text-slate-500">
              /
            </span>
            <Link
              href="/services"
              className="hover:text-white transition-colors"
            >
              Services
            </Link>
            <span aria-hidden="true" className="text-slate-500">
              /
            </span>
            <span className="text-white">CCTV &amp; Surveillance</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left 7 cols: Authoritative Headline & Primary Action */}
            <div className="lg:col-span-7">
              <h1 className="hero-reveal text-4xl sm:text-5xl lg:text-[54px] font-bold font-heading text-white tracking-tight leading-[1.08]">
                CCTV &amp; Surveillance for Dubai Villas
              </h1>
              <p className="hero-reveal anim-delay-150 mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Hardwired 4K PoE camera systems installed with concealed Cat6
                cabling, heat-rated IP67 optics, and private local NVR storage
                so you stay in full control of your footage with zero monthly
                subscriptions.
              </p>

              <div className="hero-reveal anim-delay-300 mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#cctv-quote"
                  className="group inline-flex items-center justify-center gap-2 bg-[#1F7A35] hover:bg-[#17612A] text-white font-sans text-sm sm:text-[15px] font-semibold px-6 py-3.5 rounded-[10px] transition-colors duration-200"
                >
                  <span>Request a Free Quote</span>
                  <HiArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-sm sm:text-[15px] font-semibold text-white/95 hover:text-white border border-white/30 hover:border-white/60 px-6 py-3.5 rounded-[10px] transition-colors duration-200"
                >
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right 5 cols: Quiet Hairline Specification Sheet */}
            <div className="lg:col-span-5">
              <dl className="divide-y divide-white/15 border-y border-white/15 tabular-nums">
                {HERO_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3 flex items-baseline justify-between gap-4 text-sm"
                  >
                    <dt className="text-slate-300 font-medium">
                      {spec.label}
                    </dt>
                    <dd className="text-right font-semibold text-white">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. INTERACTIVE VILLA COVERAGE BLUEPRINT
          ===================================================================== */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#10254D] tracking-tight leading-tight">
              Coverage planned around real villa blind spots
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Every exterior camera position is selected for glare balance,
              weather protection, and architectural discretion. Inspect how we
              equip each zone of a Dubai property.
            </p>
          </div>

          <CctvZoneExplorer />
        </div>
      </section>

      {/* =====================================================================
          3. ENGINEERING EXECUTION & STANDARDS
          ===================================================================== */}
      <section className="bg-[#F4F7FC] py-16 sm:py-20 lg:py-24 border-y border-slate-200/80">
        <div className="container-x max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left 5 cols: Sticky Architectural Statement */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#10254D] tracking-tight leading-tight">
                Built for Dubai concrete and 50°C summers.
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Consumer Wi-Fi cameras struggle behind reinforced concrete villa
                walls and lose battery capacity in summer heat. We install
                commercial-grade wired PoE systems with pure-copper cabling and
                sealed aluminum housings that run continuously year after year.
              </p>
              <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                All work is carried out by our in-house technical team across
                Palm Jumeirah, Emirates Hills, Arabian Ranches, Dubai Hills
                Estate, Jumeirah, and surrounding communities.
              </p>
            </div>

            {/* Right 7 cols: Hairline-Divided 4-Step Execution */}
            <div className="lg:col-span-7">
              <ol className="divide-y divide-slate-300/75 border-y border-slate-300/75">
                {EXECUTION_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-2 font-mono text-sm font-semibold text-slate-400 tabular-nums">
                      {item.step}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg sm:text-xl font-bold font-heading text-[#10254D]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Unboxed Engineering Standards Row */}
          <div className="mt-14 pt-12 border-t border-slate-300/75 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">
            <div>
              <h3 className="text-lg sm:text-xl font-bold font-heading text-[#10254D]">
                Dubai SIRA Technical Alignment
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Camera height, framing angles, retention sizing, and privacy
                masking over neighboring plots follow Dubai technical security
                guidelines from day one.
              </p>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bold font-heading text-[#10254D]">
                Private Local Storage, Zero Monthly Fees
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Your footage stays encrypted on your own dedicated NVR inside
                the villa rather than third-party cloud servers, giving you full
                privacy and AED 0 recurring fees.
              </p>
            </div>
          </div>

          {/* Restrained Supported Hardware Line */}
          <div className="mt-10 pt-8 border-t border-slate-300/75 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Hardware Platforms We Supply &amp; Maintain
            </span>
            <p className="text-sm sm:text-[15px] font-semibold text-[#10254D] tracking-tight">
              {SUPPORTED_BRANDS.join("  ·  ")}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. TRANSPARENT STARTING PACKAGES TABLE
          ===================================================================== */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#10254D] tracking-tight leading-tight">
                Transparent starting packages
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Every package includes 4K weather-rated cameras, local NVR with
                surveillance hard drive, concealed Cat6 cabling, mobile app
                setup, and a 12-month warranty.
              </p>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
              Final pricing confirmed in writing after site review.
            </p>
          </div>

          {/* Desktop & Tablet Architectural Comparison Table */}
          <div className="overflow-x-auto border-y border-slate-200">
            <table className="w-full min-w-[720px] border-collapse text-left tabular-nums">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th scope="col" className="py-4 pr-6 font-semibold">
                    System Tier
                  </th>
                  <th scope="col" className="py-4 px-4 font-semibold">
                    Cameras
                  </th>
                  <th scope="col" className="py-4 px-4 font-semibold">
                    NVR &amp; Storage
                  </th>
                  <th scope="col" className="py-4 px-4 font-semibold">
                    Retention
                  </th>
                  <th scope="col" className="py-4 px-4 font-semibold">
                    Starting Price
                  </th>
                  <th scope="col" className="py-4 pl-4 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {CCTV_PACKAGES.map((pkg) => {
                  const pkgWhatsapp = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                    pkg.whatsappText
                  )}`;
                  return (
                    <tr
                      key={pkg.name}
                      className="transition-colors duration-150 hover:bg-[#F4F7FC]/70"
                    >
                      <td className="py-6 pr-6 align-top">
                        <div className="font-heading text-base sm:text-[17px] font-bold text-[#10254D]">
                          {pkg.name}
                        </div>
                        <div className="mt-1 text-xs text-slate-500">
                          {pkg.property}
                        </div>
                      </td>
                      <td className="py-6 px-4 align-top font-medium text-[#10254D]">
                        {pkg.cameras}
                      </td>
                      <td className="py-6 px-4 align-top text-slate-700">
                        {pkg.storage}
                      </td>
                      <td className="py-6 px-4 align-top text-slate-700">
                        <div>{pkg.retention}</div>
                        <div className="mt-1 text-xs text-slate-500">
                          {pkg.warranty}
                        </div>
                      </td>
                      <td className="py-6 px-4 align-top font-bold text-base text-[#10254D] whitespace-nowrap">
                        {pkg.price}
                      </td>
                      <td className="py-6 pl-4 align-top text-right whitespace-nowrap">
                        <a
                          href={pkgWhatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 font-semibold text-[#1F7A35] hover:text-[#10254D] transition-colors"
                        >
                          <span>Get Quote</span>
                          <HiArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FREQUENTLY ASKED QUESTIONS
          ===================================================================== */}
      <section className="bg-[#F4F7FC] py-16 sm:py-20 lg:py-24 border-y border-slate-200/80">
        <div className="container-x max-w-4xl mx-auto">
          <div className="mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#10254D] tracking-tight leading-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <CctvFaqAccordion items={CCTV_FAQS} />
        </div>
      </section>

      {/* =====================================================================
          6. DIRECT QUOTATION & FORM SECTION (Open Layout Matching /contact)
          ===================================================================== */}
      <section id="cctv-quote" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left 5 cols: Direct Open Channels (No Cards, No Symbols) */}
            <div className="lg:col-span-5">
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#10254D] tracking-tight leading-tight">
                Request Your Free CCTV Quotation
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Reach out directly on WhatsApp, phone, or email, or send your
                property details using the form. Every quotation is free with no
                obligation.
              </p>

              <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
                {/* WhatsApp */}
                <div className="py-6">
                  <h3 className="text-lg font-bold font-heading text-[#10254D]">
                    WhatsApp
                  </h3>
                  <p className="mt-1.5 text-base font-semibold text-[#10254D] tabular-nums">
                    {siteConfig.whatsappDisplay}
                  </p>
                  <div className="mt-4">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-center gap-2 bg-[#1F7A35] hover:bg-[#17612A] text-white font-sans text-sm font-semibold px-5 py-2.5 rounded-[10px] transition-colors duration-200"
                    >
                      <span>Open WhatsApp</span>
                      <HiArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="py-6">
                  <h3 className="text-lg font-bold font-heading text-[#10254D]">
                    Phone
                  </h3>
                  <div className="mt-2 space-y-1.5 tabular-nums">
                    <p className="flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 w-14 shrink-0">
                        Office
                      </span>
                      <span className="text-base font-semibold text-[#10254D]">
                        {siteConfig.phone.primaryDisplay}
                      </span>
                    </p>
                    <p className="flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 w-14 shrink-0">
                        Mobile
                      </span>
                      <span className="text-base font-semibold text-[#10254D]">
                        {siteConfig.phone.mobileDisplay}
                      </span>
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={`tel:${siteConfig.phone.primary}`}
                      className="group inline-flex items-center justify-center gap-1.5 bg-[#10254D] hover:bg-[#193A73] text-white font-sans text-sm font-semibold px-4 py-2.5 rounded-[10px] transition-colors duration-200"
                    >
                      <span>Call Office</span>
                      <HiArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href={`tel:${siteConfig.phone.mobile}`}
                      className="inline-flex items-center justify-center bg-[#E3F0FC] hover:bg-[#CFE4F9] text-[#1557A0] hover:text-[#10254D] border border-[#8CBCEB] font-sans text-sm font-semibold px-4 py-2.5 rounded-[10px] transition-colors duration-200"
                    >
                      Call Mobile
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="py-6">
                  <h3 className="text-lg font-bold font-heading text-[#10254D]">
                    Email
                  </h3>
                  <p className="mt-1.5 text-base font-semibold text-[#10254D] break-all">
                    {siteConfig.email}
                  </p>
                  <div className="mt-4">
                    <a
                      href={emailUrl}
                      className="group inline-flex items-center justify-center gap-2 bg-[#E3F0FC] hover:bg-[#CFE4F9] text-[#1557A0] hover:text-[#10254D] border border-[#8CBCEB] font-sans text-sm font-semibold px-5 py-2.5 rounded-[10px] transition-colors duration-200"
                    >
                      <span>Send Email</span>
                      <HiArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="py-6">
                  <h3 className="text-lg font-bold font-heading text-[#10254D]">
                    Office Hours
                  </h3>
                  <div className="mt-2 space-y-1 text-sm text-slate-600 tabular-nums">
                    <p className="font-semibold text-[#10254D]">
                      {siteConfig.hours.weekday}
                    </p>
                    <p>{siteConfig.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 cols: Single Restrained Quotation Form Panel */}
            <div className="lg:col-span-7 border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10 bg-white">
              <div className="mb-6 pb-5 border-b border-slate-200">
                <h3 className="text-2xl font-bold font-heading text-[#10254D]">
                  Send Your Villa Details
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Share your community, approximate camera count, or whether you
                  need a new installation or upgrade.
                </p>
              </div>

              <LeadForm
                variant="quote"
                source="service:cctv-surveillance"
                serviceSlug="cctv-surveillance"
                bare={true}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
