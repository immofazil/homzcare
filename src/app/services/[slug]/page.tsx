import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { services, serviceBySlug } from "@/lib/data";
import { LeadForm } from "@/components/lead-form";
import { JsonLd, breadcrumbSchema, faqSchema, localBusinessSchema, serviceSchema } from "@/components/json-ld";
import { getServiceMezanConfig } from "@/components/service-detail/service-config";
import { ServiceFaqAccordion } from "@/components/service-detail/ServiceFaqAccordion";
import { MosaicHeroImage } from "@/components/service-detail/MosaicHeroImage";
import { IncludedRadialMap } from "@/components/service-detail/IncludedRadialMap";
import { getServiceProvisionsConfig } from "@/components/service-detail/provisions-config";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> },
): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return { title: "Service Not Found" };
  return {
    title: s.name,
    description: `${s.tagline} Licensed, insured engineers across Palm Jumeirah, Dubai Springs, and all Dubai communities. ${s.description}`,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: {
      title: s.name,
      description: s.description,
      url: `${siteConfig.url}/services/${s.slug}`,
      siteName: siteConfig.name,
      images: [{ url: `${siteConfig.url}/og-image.jpg`, width: 1200, height: 630, alt: s.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: s.name,
      description: s.description,
      images: [`${siteConfig.url}/og-image.jpg`],
    },
  };
}

function formatProvision(item: string): { title: string; desc: string } {
  if (item.includes(": ")) {
    const [title, ...rest] = item.split(": ");
    return { title: title.trim(), desc: rest.join(": ").trim() };
  }
  const parenMatch = item.match(/^(.*?)\s*\((.*?)\)$/);
  if (parenMatch) {
    return { title: parenMatch[1].trim(), desc: parenMatch[2].trim() };
  }
  if (item.includes(" with ")) {
    const [title, ...rest] = item.split(" with ");
    const desc = rest.join(" with ").trim();
    return { title: title.trim(), desc: desc.charAt(0).toUpperCase() + desc.slice(1) };
  }
  if (item.includes(", and ")) {
    const [title, ...rest] = item.split(", and ");
    const desc = rest.join(", and ").trim();
    return { title: title.trim(), desc: desc.charAt(0).toUpperCase() + desc.slice(1) };
  }
  if (item.includes(" and ") && item.length > 35) {
    const parts = item.split(" and ");
    if (parts.length === 2 && parts[0].length >= 10 && parts[1].length >= 10) {
      return {
        title: parts[0].trim(),
        desc: parts[1].trim().charAt(0).toUpperCase() + parts[1].trim().slice(1),
      };
    }
  }
  return {
    title: item,
    desc: "Standard scope provision verified prior to final handover.",
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();

  const mezan = getServiceMezanConfig(s.slug);
  const provisionsConfig = getServiceProvisionsConfig(s.slug);
  const pageUrl = `${siteConfig.url}/services/${s.slug}`;

  // Complete extended FAQs with genuine technical answers
  const extendedFaqs = [
    ...s.faqs,
    {
      q: "What warranty and after-sales support is provided?",
      a: "All equipment and workmanship are backed by HomzCare's 12-month direct warranty. We provide on-site technical support, routine calibration checks, and 24/7 emergency phone assistance across Dubai.",
    },
    {
      q: "How quickly can HomzCare dispatch an engineering team?",
      a: "For scheduled projects, we provide confirmed arrival windows within 24 to 48 hours. Emergency maintenance and repair teams are stationed across Dubai with arrival windows typically within 30 to 45 minutes.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#0B1320] selection:text-white">
      {/* Structured Data */}
      <JsonLd
        data={[
          localBusinessSchema(),
          serviceSchema(s.name, s.description, pageUrl),
          faqSchema(extendedFaqs),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Services", url: `${siteConfig.url}/services` },
            { name: s.shortName, url: pageUrl },
          ]),
        ]}
      />

      {/* =========================================================================
          1) HERO SECTION
          Calm, authoritative, architectural.
          No kickers/eyebrows, no fake star badges, no floating stat stickers.
          Fraunces (Headings) + IBM Plex Sans (Body, CTAs, Meta).
          ========================================================================= */}
      <header className="relative bg-[#0B1320] text-white py-12 sm:py-16 lg:py-20 border-b border-slate-800">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Heading, Subheading, CTAs, Reassurance */}
            <div className="lg:col-span-7 space-y-6">
              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-semibold font-display text-white tracking-[-0.02em] leading-[1.12]">
                {mezan.heroHeadline}
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg text-slate-300 font-plex font-normal leading-[1.7] max-w-2xl tracking-normal">
                {mezan.heroSubheadline}
              </p>

              {/* Grounded Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href="#quote-section"
                  className="inline-flex items-center justify-center text-xs sm:text-sm font-semibold font-plex uppercase tracking-wider px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md hover:shadow-lg transition-all active:scale-[0.99]"
                >
                  Request an On-Site Survey
                </a>

                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                    `Hello HomzCare, I would like to request technical details for ${s.shortName} in Dubai.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-xs sm:text-sm font-semibold font-plex uppercase tracking-wider px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 backdrop-blur-sm transition-all"
                >
                  WhatsApp Dispatch
                </a>
              </div>
            </div>

            {/* Right Column: Architectural Sliced Mosaic Grid */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <MosaicHeroImage
                src={mezan.heroImage}
                alt={mezan.heroImageAlt}
                slug={s.slug}
              />
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================================
          2) SERVICE OVERVIEW & ENGINEERING SCOPE
          Editorial 60/40 layout with Fraunces (H2) and IBM Plex Sans (Body/Spec).
          Right-column definition list with subtle service accent marker.
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 min-[900px]:grid-cols-12 gap-8 min-[900px]:gap-14 items-start">
            {/* Left Column: 60% (~7 cols) - Narrative & Headline */}
            <div className="order-1 min-[900px]:col-span-7 flex flex-col justify-between">
              <div>
                <h2 className="font-display font-semibold text-[clamp(34px,3.2vw,56px)] leading-[1.05] tracking-[-0.02em] text-[#0B1320] mb-4">
                  Engineering precision from initial survey to certified handover.
                </h2>

                <div className="space-y-3.5 max-w-[62ch]">
                  <p className="font-plex font-normal text-[16px] sm:text-[17.5px] leading-[1.7] text-slate-700 tracking-normal">
                    {mezan.aboutParagraph}
                  </p>

                  <p className="font-plex font-normal text-[16px] sm:text-[17.5px] leading-[1.7] text-slate-700 tracking-normal">
                    Whether deploying in Dubai Springs, Jumeirah Golf Estates, Jumeirah Beach Residence, Dubai Hills Estate, Al Barsha, or Palm Jumeirah villas, our engineers handle authority alignment, community gate permits, internal wall threading, and direct device provisioning without disruption to your daily routine.
                  </p>
                </div>
              </div>

              {/* Desktop Inline CTA row - Left Bottom */}
              <div className="hidden min-[900px]:flex items-center justify-between gap-4 mt-7 py-4 px-5 sm:px-6 rounded-xl border border-slate-200/70 bg-[#0B1320]/[0.015]">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-plex text-slate-600">
                  <span className="font-medium text-slate-500">Speak with an engineer:</span>
                  <a
                    href={`tel:${siteConfig.phone.primary}`}
                    className="font-semibold text-navy hover:text-teal-700 transition-colors tabular-nums"
                  >
                    {siteConfig.phone.primaryDisplay}
                  </a>
                </div>
                <a
                  href="#quote-section"
                  className="px-5 py-2.5 rounded-lg bg-[#0B1320] hover:bg-slate-800 text-white font-plex font-semibold text-xs uppercase tracking-wider transition-colors shrink-0 shadow-2xs"
                >
                  Book on-site survey
                </a>
              </div>
            </div>

            {/* Right Column: 40% (~5 cols) - Refined Definition List with Subtle Tint */}
            <div className="order-2 min-[900px]:col-span-5">
              <div className="rounded-2xl p-6 sm:p-7 border border-slate-200/60 bg-[#0B1320]/[0.02]">
                <dl className="divide-y divide-slate-200/70">
                  {mezan.features.map((f, idx) => (
                    <div
                      key={idx}
                      className="py-[22px] first:pt-0 last:pb-0 border-l-2 pl-4 transition-colors"
                      style={{
                        borderLeftColor: s.slug === "cctv-surveillance" ? "#0D9488" : mezan.accent || "#0D9488",
                      }}
                    >
                      <dt className="font-plex font-semibold text-[15px] sm:text-base text-[#0B1320] tracking-normal mb-1 leading-snug">
                        {f.title}
                      </dt>
                      <dd className="font-plex font-normal text-xs sm:text-sm text-slate-600 leading-[1.6] line-clamp-2 m-0">
                        {f.desc}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Mobile CTA row - Order 3 (Stacked below right column on mobile) */}
            <div className="order-3 min-[900px]:hidden flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-xl border border-slate-200/70 bg-[#0B1320]/[0.015]">
              <div className="flex items-center justify-between sm:justify-start gap-2 text-xs sm:text-sm font-plex text-slate-600">
                <span className="font-medium text-slate-500">Speak with an engineer:</span>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="font-semibold text-navy hover:text-teal-700 transition-colors tabular-nums"
                >
                  {siteConfig.phone.primaryDisplay}
                </a>
              </div>
              <a
                href="#quote-section"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#0B1320] hover:bg-slate-800 text-white font-plex font-semibold text-xs uppercase tracking-wider transition-colors shrink-0 shadow-2xs text-center"
              >
                Book on-site survey
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3) APPLICATION BY PROPERTY TYPOLOGY
          Replaces the loud solid yellow banner and overlapping cards.
          Editorial, quiet light-slate surface, static images (NO zoom on hover).
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold font-display text-[#0B1320] tracking-[-0.02em] leading-[1.18] mb-4">
              {mezan.idealTitle || "Tailored across Dubai property typologies."}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-plex font-normal leading-[1.7]">
              {mezan.idealDescription || "Technical specifications and mounting methods are carefully adapted to match your community regulations and building infrastructure."}
            </p>
          </div>

          {/* Mosaic Photographic Grid: Alternating staggered widths matching reference layout */}
          {mezan.scopeCards && mezan.scopeCards.length >= 4 ? (
            <div className="space-y-4 sm:space-y-6">
              {/* Row 1: 7 / 5 split */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
                <div className="md:col-span-7 relative h-[280px] sm:h-[340px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm bg-slate-900 group">
                  <Image
                    src={mezan.scopeCards[0].image || `/services/${s.slug}/use-case-1.jpg`}
                    alt={mezan.scopeCards[0].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="md:col-span-5 relative h-[280px] sm:h-[340px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm bg-slate-900 group">
                  <Image
                    src={mezan.scopeCards[1].image || `/services/${s.slug}/use-case-2.jpg`}
                    alt={mezan.scopeCards[1].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Row 2: 5 / 7 split */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
                <div className="md:col-span-5 relative h-[280px] sm:h-[340px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm bg-slate-900 group">
                  <Image
                    src={mezan.scopeCards[2].image || `/services/${s.slug}/use-case-3.jpg`}
                    alt={mezan.scopeCards[2].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="md:col-span-7 relative h-[280px] sm:h-[340px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm bg-slate-900 group">
                  <Image
                    src={mezan.scopeCards[3].image || `/services/${s.slug}/use-case-4.jpg`}
                    alt={mezan.scopeCards[3].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* =========================================================================
          4) STANDARD PROVISIONS INCLUDED WITH EVERY INSTALLATION
          Clean editorial rows on white surface, muted navy check ticks, 1px dividers.
          Calm on-brand pricing commitment block below.
          ========================================================================= */}
      {/* =========================================================================
          4) STANDARD PROVISIONS INCLUDED WITH EVERY INSTALLATION
          Radial Infographic System Map with Service-Specific Center Product
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl font-semibold font-display text-[#0B1320] tracking-[-0.02em] leading-[1.18] mb-3">
              Standard provisions included with every installation.
            </h2>
            <p className="text-base text-slate-600 font-plex font-normal leading-[1.7]">
              Every project is fully provisioned with authentic hardware, solid-core cabling, concealed containment, and comprehensive commissioning.
            </p>
          </div>

          {/* Radial Infographic Map Component */}
          <IncludedRadialMap
            accentColor={provisionsConfig.accentColor}
            centerImage={provisionsConfig.centerImage}
            centerLabel={provisionsConfig.centerLabel}
            items={provisionsConfig.items}
          />

          {/* Calm, On-Brand Pricing Commitment Block */}
          <div
            className="mt-14 sm:mt-16 rounded-2xl bg-slate-50/90 border border-slate-200/80 border-l-4 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            style={{ borderLeftColor: provisionsConfig.accentColor || "#1B3A6B" }}
          >
            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-semibold font-display text-navy">
                Itemized pricing with zero hidden surcharges.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-plex leading-[1.7] max-w-3xl">
                {s.pricing}
              </p>
            </div>

            <a
              href="#quote-section"
              className="btn btn-primary text-xs sm:text-sm font-semibold font-plex uppercase tracking-wider px-7 py-3.5 rounded-xl sm:shrink-0 text-center shadow-xs transition-all"
            >
              Get Itemized Quote
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5) DUBAI COMPLIANCE & ENGINEERING STANDARDS
          Replaces fake counter metrics with genuine regulatory facts.
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#0B1320] text-white border-b border-slate-800">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold font-display text-white tracking-[-0.02em] leading-[1.18] mb-4">
              Certified compliance with Dubai authorities.
            </h2>
            <p className="text-base text-slate-300 font-plex font-normal leading-[1.7]">
              All electrical, network, and security installations are executed in strict alignment with Dubai Civil Defense, DEWA electrical codes, and SIRA technical frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* SIRA Framework Box */}
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="text-xl font-semibold font-display text-white">
                SIRA-Aligned Security Standards
              </h3>
              <p className="text-sm text-slate-300 font-plex leading-[1.7]">
                For commercial facilities, retail spaces, and luxury residences requiring formal surveillance certifications, our installations adhere to minimum camera resolution mandates, mandatory retention schedules, tamper-resistant mounting heights, and secure video archiving protocols.
              </p>
              <div className="text-xs text-slate-400 font-plex pt-2 border-t border-slate-800/80">
                <span>Documentation: Site layouts, Camera coverage maps, and System sign-off report</span>
              </div>
            </div>

            {/* DEWA Framework Box */}
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="text-xl font-semibold font-display text-white">
                DEWA Electrical & Wiring Compliance
              </h3>
              <p className="text-sm text-slate-300 font-plex leading-[1.7]">
                Power distribution boards, smart switches, and power supplies are equipped with dedicated circuit breaker isolation, proper grounding, surge suppression, and heat-resistant containment built specifically to endure Dubai summer ambient temperature extremes.
              </p>
              <div className="text-xs text-slate-400 font-plex pt-2 border-t border-slate-800/80">
                <span>Safety: Isolated circuits, Overload trip protection, and Fire-rated UPVC conduits</span>
              </div>
            </div>
          </div>

          {/* Real Equipment & Hardware Ecosystem */}
          <div className="pt-8 border-t border-slate-800">
            <span className="block text-xs font-semibold font-plex uppercase tracking-widest text-slate-400 mb-6 text-center sm:text-left">
              Engineered With Enterprise Hardware Ecosystems
            </span>
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-6 text-slate-300 font-plex font-semibold text-sm sm:text-base">
              <span>HIKVISION</span>
              <span>DAHUA</span>
              <span>HONEYWELL</span>
              <span>SCHNEIDER ELECTRIC</span>
              <span>PHILIPS HUE</span>
              <span>UBIQUITI UNIFI</span>
              <span>APPLE HOMEKIT</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6) VERIFIED TECHNICAL PROJECT GALLERY
          Static 6-photo masonry showcasing real wiring, installations & testing.
          NO hover zoom animations.
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold font-display text-[#0B1320] tracking-[-0.02em] leading-[1.18] mb-3">
              On-site technical deployment gallery.
            </h2>
            <p className="text-base text-slate-600 font-plex font-normal leading-[1.7]">
              Photographs of actual cable routing, device mounting, server rack terminations, and finished residential handovers across Dubai.
            </p>
          </div>

          {/* 6-Photo Grid: Strictly static images */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {mezan.galleryPhotos.map((photo, idx) => (
              <div
                key={idx}
                className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xs"
              >
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="block text-xs sm:text-sm font-semibold font-plex line-clamp-1">
                    {photo.title}
                  </span>
                  <span className="block text-[11px] text-slate-300 font-plex mt-0.5">
                    HomzCare Engineering
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7) FREQUENTLY ASKED QUESTIONS (Split Consultation Callout + Accordion)
          Fraunces (Headings) + IBM Plex Sans (Body/Meta).
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Consultation Card */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-semibold font-display text-[#0B1320] tracking-[-0.02em] leading-[1.18]">
                Frequently asked questions.
              </h2>
              <p className="text-base text-slate-600 font-plex font-normal leading-[1.7]">
                Clear details on municipal authority permits, typical installation lead times, hardware guarantees, and emergency response across Dubai.
              </p>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
                <span className="text-xs font-semibold font-plex uppercase tracking-wider text-slate-500 block">
                  Direct Technical Support
                </span>
                <p className="text-sm text-slate-700 font-plex leading-[1.7]">
                  Need a bespoke layout assessment or building management NOC consultation? Speak directly with our senior engineering lead.
                </p>
                <div className="pt-2 flex flex-col gap-2.5">
                  <a
                    href={`tel:${siteConfig.phone.primary}`}
                    className="text-sm font-semibold font-plex text-[#0B1320] hover:text-amber-600 transition-colors tabular-nums"
                  >
                    {siteConfig.phone.primaryDisplay}
                  </a>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                      `Hello HomzCare, I have a technical question regarding ${s.shortName} in Dubai.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold font-plex text-emerald-700 hover:text-emerald-800 transition-colors"
                  >
                    WhatsApp Technical Support
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Accordion */}
            <div className="lg:col-span-7">
              <ServiceFaqAccordion faqs={extendedFaqs} accent={s.slug === "cctv-surveillance" ? "#0D9488" : mezan.accent || "#D97706"} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8) DIRECT QUOTE & CONSULTATION SECTION
          Clean, focused, high-contrast.
          No stock photos of people pointing at forms.
          ========================================================================= */}
      <section id="quote-section" className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold font-display text-[#0B1320] tracking-[-0.02em] leading-[1.18] mb-3">
              Request an on-site survey or quotation.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-plex font-normal leading-[1.7]">
              Confirm an engineering visit across any Dubai neighborhood. Written scopes and transparent hardware pricing provided within 24 hours.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-10">
            <div className="mb-6 pb-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold font-plex uppercase tracking-wider text-slate-500 block">
                  Service Selection
                </span>
                <span className="text-lg font-semibold font-display text-[#0B1320]">
                  {s.name}
                </span>
              </div>
              <span className="text-xs font-semibold font-plex text-emerald-700">
                Direct Dispatch
              </span>
            </div>

            <LeadForm
              variant="service"
              source={`service:${s.slug}`}
              serviceSlug={s.slug}
              bare={true}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
