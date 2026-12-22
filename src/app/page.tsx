import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { blogPosts } from "@/lib/data";
import { ServicesAccordionSection } from "@/sections/ServicesAccordionSection";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { WhyHomzCare } from "@/sections/WhyHomzCare";
import { HomeContactCard } from "@/components/HomeContactCard";
import { HowItWorksSteps } from "@/components/HowItWorksSteps";
import { CustomerReviews } from "@/components/CustomerReviews";
import { HiStar } from "react-icons/hi2";
import {
  JsonLd,
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
  organizationSchema,
} from "@/components/json-ld";

export const dynamic = "force-static";

const homeTitle = "Homzcare Dubai - AC Maintenance, Cleaning and Smart Home Services";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

const heroFAQs = [
  {
    q: "Are you licensed in Dubai?",
    a: "Yes. Homzcare (HomeCare Dubai) is a licensed technical services company focused exclusively on private villas across Dubai Springs, Jumeirah Golf Estates, Jumeirah Beach Residence, Dubai Hills Estate, Al Barsha, and Palm Jumeirah.",
  },
  {
    q: "Do you service apartments or only villas?",
    a: "Homzcare focuses exclusively on private villas. We provide same-day AC maintenance, duct and coil cleaning, villa deep cleaning, and smart home upgrades in Dubai Springs, Jumeirah Golf Estates, Jumeirah Beach Residence (JBR), Dubai Hills Estate, Al Barsha Villas, and Palm Jumeirah.",
  },
  {
    q: "How is pricing handled?",
    a: "We provide fixed written quotes after a quick phone or site assessment. Work never starts without your explicit approval.",
  },
];

function briefSentence(text: string): string {
  const firstPeriod = text.indexOf(".");
  if (firstPeriod > 20 && firstPeriod < 140) {
    return text.slice(0, firstPeriod + 1);
  }
  return text.length > 125 ? `${text.slice(0, 122).trimEnd()}...` : text;
}

function HeroPartialStarIcon({ fillPercent = 90 }: { fillPercent?: number }) {
  const clipId = `hero-star-partial-${fillPercent}`;
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 sm:h-6 sm:w-6 shrink-0"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width={`${(24 * fillPercent) / 100}`} height="24" />
        </clipPath>
      </defs>
      <path
        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
        className="fill-white/20"
      />
      <path
        clipPath={`url(#${clipId})`}
        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
        className="fill-emerald-400"
      />
    </svg>
  );
}

export default function HomePage() {
  const journalPosts = blogPosts.slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          localBusinessSchema({ includeAggregateRating: true }),
          breadcrumbSchema([{ name: "Home", url: siteConfig.url }]),
          faqSchema(heroFAQs),
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-navy text-white py-12 sm:py-16 lg:py-16 min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] flex items-center overflow-x-clip">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2000&q=80&auto=format&fit=crop')",
            }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-navy-dark/80" aria-hidden="true" />
        </div>
        <div className="relative container-x text-white w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <h1 className="hero-reveal text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight">
                We Make Your Home{" "}
                <span className="font-cursive font-bold text-emerald-400 text-[1.22em] leading-[0.95] tracking-normal inline-block pr-2">
                  Smarter
                </span>
              </h1>
              <p className="hero-reveal mt-5 text-base sm:text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
                Licensed HomeCare and smart home technical services exclusively for Dubai villas. Reliable AC maintenance, villa cleaning, CCTV security, and 24/7 care in Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha, and Palm Jumeirah.
              </p>
              <div className="hero-reveal mt-8 flex flex-col sm:flex-row gap-3.5">
                <Link href="/contact" className="btn btn-primary !py-3.5 !px-6 text-base shadow-md">
                  Get a Free Quote
                </Link>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="btn bg-white text-navy hover:bg-soft !py-3.5 !px-6 text-base shadow-sm"
                >
                  Call {siteConfig.phone.primaryDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <a
                href="#reviews"
                aria-label="Rated 4.9 out of 5 stars across 120 plus verified Dubai reviews"
                className="hero-reveal inline-flex flex-col items-start lg:items-end text-left lg:text-right -rotate-[3deg] lg:-rotate-[6deg] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-xl px-2 py-1"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-rating italic text-[124px] sm:text-[152px] lg:text-[168px] xl:text-[184px] font-extrabold leading-[0.8] tracking-[-0.04em] text-emerald-400 tabular-nums pr-2">
                    4.9
                  </span>
                  <span className="font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-white/80">
                    out of 5
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
                  <HiStar className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-400" />
                  <HiStar className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-400" />
                  <HiStar className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-400" />
                  <HiStar className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-400" />
                  <HeroPartialStarIcon fillPercent={90} />
                </div>

                <div className="mt-3 font-sans text-sm sm:text-base font-bold text-white tracking-tight">
                  120+ Verified Dubai Reviews
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <CustomerReviews />

      {/* 7 Core Services Strip Carousel */}
      <section className="bg-white">
        <div className="container-x py-10 md:py-12">
          <ServicesCarousel />
        </div>
      </section>

      {/* Why Homzcare */}
      <WhyHomzCare />

      {/* Services Accordion Gallery Section */}
      <ServicesAccordionSection />

      {/* What Happens When You Book */}
      <section
        aria-labelledby="how-it-works-heading"
        className="py-14 sm:py-16 md:py-20 bg-[#10254D] text-white"
      >
        <div className="container-x">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <h2
                id="how-it-works-heading"
                className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.15] text-white"
              >
                What happens when you book
              </h2>
              <p className="font-plex text-[15px] sm:text-base font-normal text-white/75 mt-3 leading-[1.6] max-w-xl">
                No call-center scripts or open-ended hourly billing. You deal directly with our Dubai dispatch desk and the technician at your gate.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                  siteConfig.whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1F7A35] text-white text-sm font-medium cursor-pointer transition-colors hover:bg-[#18612A] active:bg-[#145223] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                WhatsApp our dispatch desk
              </a>
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="inline-flex items-center min-h-[44px] px-1 text-sm font-medium text-white underline underline-offset-4 decoration-white/35 cursor-pointer transition-colors hover:text-emerald-400 hover:decoration-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 rounded-lg"
              >
                Or call {siteConfig.phone.primaryDisplay}
              </a>
            </div>
          </div>

          <HowItWorksSteps />
        </div>
      </section>

      {/* Technical Journal (Condensed) */}
      <section className="py-10 sm:py-12 md:py-14 bg-white">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy tracking-tight">
                Technical Journal
              </h2>
              <p className="text-sm sm:text-base text-ink-soft mt-2 leading-relaxed">
                Practical AC maintenance, property cleaning, and home security guides from our Dubai engineering team.
              </p>
            </div>
            <Link
              href="/blog"
              className="text-sm font-bold text-navy hover:text-green transition-colors"
            >
              View all articles
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journalPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between bg-white rounded-2xl border border-line overflow-hidden shadow-2xs hover:border-green transition-colors"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-navy/5 overflow-hidden">
                    <Image
                      src={post.featuredImage.url}
                      alt={post.featuredImage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-green mb-2">
                      {post.category}
                    </div>
                    <h3 className="text-lg font-bold text-navy group-hover:text-green transition-colors leading-snug mb-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-ink-soft leading-relaxed">
                      {briefSentence(post.excerpt)}
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-2">
                  <span className="text-sm font-bold text-navy group-hover:text-green transition-colors">
                    Read guide
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us - Direct Actions Only */}
      <section id="contact" className="py-10 sm:py-12 md:py-14 bg-[#EEF3F9]">
        <div className="container-x">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy tracking-tight">
              Direct Technical Care Across Dubai
            </h2>
            <p className="text-sm sm:text-base text-ink-soft mt-2.5 leading-relaxed">
              Message us on WhatsApp or call our dispatch team for AC maintenance, residential cleaning, or smart home support.
            </p>
          </div>

          <HomeContactCard />
        </div>
      </section>
    </>
  );
}
