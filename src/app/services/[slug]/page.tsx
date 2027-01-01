import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiArrowRight, HiCheck, HiOutlinePhone } from "react-icons/hi2";
import { siteConfig } from "@/lib/site-config";
import { serviceBySlug } from "@/lib/data";
import { blogPosts } from "@/lib/blog-posts";
import { BlogCard } from "@/components/blog/BlogCard";
import {
  JsonLd,
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
  serviceSchema,
} from "@/components/json-ld";
import { LinkedText } from "@/components/LinkedText";
import { HomeContactCard } from "@/components/HomeContactCard";
import { ServiceFaqAccordion } from "@/components/service-detail/ServiceFaqAccordion";
import { ServiceProcessFlow } from "@/components/service-detail/ServiceProcessFlow";
import { TornPaperPhoto } from "@/components/service-detail/TornPaperPhoto";
import {
  ALL_SERVICE_SLUGS,
  getServicePageData,
} from "@/components/service-detail/service-pages-data";

type Params = { slug: string };

// Unknown addresses return a real 404 instead of a page that says "not found" with status 200
export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getServicePageData(slug);
  if (!data) return { title: "Service Not Found" };

  const ogImg =
    typeof data.heroImage === "string"
      ? `${siteConfig.url}${data.heroImage}`
      : `${siteConfig.url}/og-image.jpg`;

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `/services/${data.slug}` },
    openGraph: {
      title: `${data.shortName} in Dubai | Homzcare`,
      description: data.ogDescription,
      url: `${siteConfig.url}/services/${data.slug}`,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImg,
          alt: `${data.shortName} for Dubai Villas | Homzcare`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${data.shortName} in Dubai | Homzcare`,
      description: data.ogDescription,
      images: [ogImg],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const data = getServicePageData(slug);
  const catalogService = serviceBySlug(slug);
  if (!data) notFound();

  const pageUrl = `${siteConfig.url}/services/${data.slug}`;

  const relatedServices = (catalogService?.related ?? [])
    .map((relSlug) => getServicePageData(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);

  const guides = data.guides
    .map((guideSlug) => blogPosts.find((post) => post.slug === guideSlug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  return (
    <div className="min-h-screen bg-white text-[#10254D] font-sans">
      <JsonLd
        data={[
          localBusinessSchema(),
          serviceSchema(
            data.schemaName,
            data.schemaDescription,
            pageUrl,
            typeof data.heroImage === "string" ? `${siteConfig.url}${data.heroImage}` : undefined
          ),
          faqSchema(data.faqs),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Services", url: `${siteConfig.url}/services` },
            { name: data.shortName, url: pageUrl },
          ]),
        ]}
      />

      {/* =====================================================================
          1. CENTERED HERO BANNER (Matching /services, /about, /areas-we-serve & /contact)
          ===================================================================== */}
      <section className="relative overflow-hidden bg-navy text-white py-14 sm:py-18 lg:py-22 min-h-[300px] sm:min-h-[360px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={data.heroImage}
            alt={data.heroImageAlt}
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0C1F3E]/82 via-[#10254D]/82 to-[#091832]/92"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 container-x text-center max-w-3xl mx-auto">
          <h1 className="hero-reveal text-4xl sm:text-5xl md:text-[54px] font-bold font-heading text-white tracking-tight leading-tight">
            {data.heroTitle}
          </h1>
          <p className="hero-reveal anim-delay-150 mt-4 text-base sm:text-lg text-slate-100/95 font-sans leading-relaxed max-w-2xl mx-auto">
            {data.heroSummary}
          </p>
          <div className="hero-reveal anim-delay-250 mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#free-quote"
              className="btn btn-primary min-h-[48px] !py-3.5 !px-7 text-sm sm:text-base shadow-md w-full sm:w-auto"
            >
              Get a Free Quote
            </a>
            <a
              href={`tel:${siteConfig.phone.primary}`}
              className="btn bg-white text-[#10254D] hover:bg-soft min-h-[48px] !py-3.5 !px-7 text-sm sm:text-base shadow-sm tabular-nums w-full sm:w-auto"
            >
              Call {siteConfig.phone.primaryDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. INTRO SPLIT WITH GREEN CHECKMARKS & TORN-PAPER EDITORIAL PHOTO
          ===================================================================== */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-x">
          <h2 className="reveal text-3xl sm:text-4xl lg:text-[40px] font-bold font-heading text-[#10254D] tracking-tight leading-[1.12] mb-6 sm:mb-8">
            {data.introHeading}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="reveal-left lg:col-span-6 space-y-5">
              <p className="text-sm sm:text-base text-[#334155] font-sans leading-relaxed">
                {data.introParagraph}
              </p>

              <ul className="space-y-3 pt-1">
                {data.introHighlights.map((item) => (
                  <li key={item.strong} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 w-5 h-5 rounded-full bg-[#1F7A35] flex items-center justify-center text-white shrink-0"
                      aria-hidden="true"
                    >
                      <HiCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                      {item.lead}{" "}
                      <strong className="font-bold text-[#10254D]">
                        {item.strong}
                      </strong>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-3">
                <a
                  href="#free-quote"
                  className="btn btn-primary min-h-[46px] inline-flex items-center justify-center text-xs sm:text-sm font-bold uppercase tracking-wider px-7 py-3.5 rounded-[10px] shadow-sm"
                >
                  Request Written Quote
                </a>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#10254D] hover:text-[#1F7A35] transition-colors py-2 tabular-nums"
                >
                  <HiOutlinePhone className="w-4 h-4" aria-hidden="true" />
                  <span>Call now ({siteConfig.phone.primaryDisplay})</span>
                </a>
              </div>
            </div>

            {/* Right Torn-Paper Collage Photo Frame */}
            <div className="reveal-right delay-100 lg:col-span-6 flex items-center justify-center">
              <TornPaperPhoto
                src={data.introImage}
                alt={data.introImageAlt}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. STAGGERED 4-COLUMN EDITORIAL SCOPE SECTION ON LIGHT BLUE
          ===================================================================== */}
      <section className="py-12 sm:py-16 bg-[#F4F7FC]">
        <div className="container-x max-w-6xl mx-auto">
          <div className="reveal mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-[#10254D] tracking-tight leading-tight">
              {data.explorerHeading}{" "}
              <span className="text-[#1557A0]">{data.explorerHighlight}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y divide-slate-200 sm:divide-y-0 sm:gap-x-8 sm:gap-y-10 lg:gap-0 items-stretch">
            {data.zones.map((zone, idx) => {
              const staggerOffsets = [
                "lg:pt-0",
                "lg:pt-32",
                "lg:pt-5",
                "lg:pt-28",
              ];
              const colDelays = ["", "delay-100", "delay-150", "delay-200"];
              return (
                <div
                  key={zone.id}
                  className={`reveal ${colDelays[idx] ?? ""} py-7 sm:py-0 lg:px-7 ${
                    idx === 0 ? "pt-0 lg:pl-0" : ""
                  } ${idx === data.zones.length - 1 ? "pb-0 lg:pr-0" : ""}`}
                >
                  <div className={staggerOffsets[idx] ?? ""}>
                    <h3
                      className={`font-bold font-heading text-[#10254D] tracking-tight leading-[1.2] ${
                        idx === 0
                          ? "text-xl sm:text-2xl lg:text-[23px]"
                          : "text-lg sm:text-xl lg:text-[20px]"
                      }`}
                    >
                      {zone.title}
                    </h3>
                    <p className="mt-4 text-sm text-[#334155] font-sans leading-[1.68]">
                      <LinkedText text={zone.summary} links={zone.textLinks} />
                    </p>
                    <p className="mt-3.5 text-sm text-[#475569] font-sans leading-[1.68]">
                      <LinkedText text={zone.detail} links={zone.textLinks} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. HOW WE WORK — ORGANIC STAGGERED 4-STEP FLOW ON WHITE
          ===================================================================== */}
      <section className="py-12 sm:py-16 bg-white text-[#10254D]">
        <div className="container-x">
          <div className="reveal max-w-2xl mb-6 sm:mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-[-0.02em] leading-[1.15] text-[#10254D]">
              {data.executionHeading}
            </h2>
          </div>

          <ServiceProcessFlow steps={data.executionSteps} />
        </div>
      </section>

      {/* =====================================================================
          5. STANDARDS — SIGNATURE LIGHT-BLUE EDITORIAL BAND (/unslop)
          Matches Homzcare #C2DCF5 band; Newsreader display + Montserrat list.
          No boxes, no lines, no ticks, no numbers, no dots, no em dashes.
          ===================================================================== */}
      <section className="bg-[#C2DCF5] text-[#10254D] py-16 sm:py-20">
        <div className="container-x max-w-5xl mx-auto">
          <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-newsreader text-4xl sm:text-[46px] font-semibold text-[#10254D] leading-[1.06] tracking-[-0.025em] text-balance">
                Our standard on every villa
              </h2>
              <ul className="mt-8 space-y-3.5 pl-2 list-none m-0">
                {data.stripPillars.map((pillar) => (
                  <li key={pillar} className="flex items-center gap-3">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-4 w-4 shrink-0 text-[#18612A]"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 8.5L6.2 12.2L13.5 3.8"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                      />
                    </svg>
                    <span className="font-sans text-[15px] sm:text-base font-medium text-[#10254D] leading-snug">
                      {pillar}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 space-y-8">
              {data.standards.map((standard) => (
                <div key={standard.title}>
                  <h3 className="font-newsreader text-2xl sm:text-[28px] font-semibold text-[#10254D] leading-[1.18] tracking-[-0.02em]">
                    {standard.title}
                  </h3>
                  <p className="mt-3 max-w-[54ch] font-sans text-sm sm:text-[15.5px] font-normal text-[#1E293B] leading-[1.7] text-pretty">
                    {standard.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. FREQUENTLY ASKED QUESTIONS (Exact /contact Section 3 signature)
          ===================================================================== */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-x max-w-4xl mx-auto">
          <div className="reveal text-center mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#10254D] tracking-tight leading-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="reveal">
            <ServiceFaqAccordion items={data.faqs} idPrefix={data.slug} />
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. CONTACT US (Exact Homepage HomeContactCard — Email, WhatsApp, Phone)
          ===================================================================== */}
      <section id="free-quote" aria-labelledby="contact-heading" className="bg-white">
        <HomeContactCard
          subtitle={`Need ${data.shortName.toLowerCase()} for your Dubai villa? Reach out via email, WhatsApp, or phone and speak with our desk directly.`}
          whatsappText={data.heroWhatsappText}
          emailSubject={data.emailSubject}
          posterPrompt={`Need ${data.shortName.toLowerCase()} for your villa?`}
        />
      </section>

      {/* =====================================================================
          8. ARTICLES ABOUT THIS SERVICE
          ===================================================================== */}
      {guides.length > 0 && (
        <section aria-labelledby="guides-heading" className="bg-[#F4F7FC] py-12 sm:py-16">
          <div className="reveal container-x max-w-[1040px] mx-auto">
            <h2
              id="guides-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#10254D] tracking-tight text-center"
            >
              Helpful Guides Before You Book
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              {guides.map((post) => (
                <BlogCard key={post.slug} post={post} variant="horizontal" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          9. RELATED VILLA SERVICES CLOSING STRIP (Photo-Backed Buttons)
          ===================================================================== */}
      {relatedServices.length > 0 && (
        <section className="bg-white py-12 sm:py-16">
          <div className="reveal container-x max-w-[1040px] mx-auto text-center">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#10254D] tracking-tight">
              Explore Related Villa Services
            </h2>
            <p className="mt-3 font-sans text-sm sm:text-base text-[#334155] max-w-2xl mx-auto leading-relaxed">
              Every service is delivered in-house by our DED-licensed Dubai
              villa engineering team.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[820px] mx-auto">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group relative flex min-h-[112px] sm:min-h-[124px] items-center justify-center overflow-hidden rounded-[12px] px-5 py-4 text-center shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-2"
                >
                  <Image
                    src={rel.heroImage}
                    alt={rel.heroImageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#09172E]/68 transition-colors duration-200 group-hover:bg-[#09172E]/52"
                  />
                  <span className="relative z-10 font-heading text-base sm:text-[17px] font-bold text-white leading-snug tracking-tight">
                    {rel.shortName}
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/services"
                className="group inline-flex min-h-[44px] items-center gap-2 font-sans text-sm sm:text-[15px] font-medium text-[#1557A0] hover:text-[#10254D] border-b border-transparent hover:border-[#10254D] active:border-[#10254D] focus-visible:border-[#10254D] focus-visible:outline-none pb-0.5 transition-colors duration-200"
              >
                <span>View All Services</span>
                <HiArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/areas-we-serve"
                className="group inline-flex min-h-[44px] items-center gap-2 font-sans text-sm sm:text-[15px] font-medium text-[#1557A0] hover:text-[#10254D] border-b border-transparent hover:border-[#10254D] active:border-[#10254D] focus-visible:border-[#10254D] focus-visible:outline-none pb-0.5 transition-colors duration-200"
              >
                <span>Check Areas We Serve</span>
                <HiArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
