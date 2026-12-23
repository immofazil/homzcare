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
import { HiStar, HiOutlineArrowRight } from "react-icons/hi2";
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

function HeroPartialStarIcon({ fillPercent = 80 }: { fillPercent?: number }) {
  const clipId = `hero-star-partial-${fillPercent}`;
  const starLeft = 2.25;
  const starWidth = 19.5;
  const clipWidth = starLeft + (starWidth * fillPercent) / 100;
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width={clipWidth} height="24" />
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
  const journalPosts = blogPosts.slice(0, 6);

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
              <h1 className="hero-reveal font-inter text-[44px] sm:text-6xl lg:text-[68px] font-bold leading-[1.04] tracking-[-0.035em]">
                We Make Your Home{" "}
                <span className="font-garamond italic font-light text-[1.14em] leading-[0.9] tracking-[-0.015em] text-emerald-300 inline-block pr-1">
                  Smarter.
                </span>
              </h1>
              <p className="hero-reveal anim-delay-100 font-inter mt-5 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
                Licensed HomeCare and smart home technical services exclusively for Dubai villas. Reliable AC maintenance, villa cleaning, CCTV security, and 24/7 care in Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha, and Palm Jumeirah.
              </p>
              <div className="hero-reveal anim-delay-200 mt-8 flex flex-col sm:flex-row gap-3.5">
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
                className="hero-reveal anim-delay-300 group inline-flex flex-col items-start lg:items-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-xl px-2 py-1 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-inter font-semibold text-[96px] sm:text-[120px] lg:text-[136px] leading-[0.82] tracking-[-0.04em] text-white tabular-nums">
                    4.9
                  </span>
                  <span className="font-garamond italic font-light text-3xl sm:text-[38px] leading-none text-emerald-300">
                    out of 5
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <HiStar className="h-5 w-5 text-emerald-400" />
                    <HiStar className="h-5 w-5 text-emerald-400" />
                    <HiStar className="h-5 w-5 text-emerald-400" />
                    <HiStar className="h-5 w-5 text-emerald-400" />
                    <HeroPartialStarIcon fillPercent={80} />
                  </div>
                  <span className="font-inter text-sm font-medium text-white/85 group-hover:text-white transition-colors">
                    120+ verified Dubai reviews
                  </span>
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
        className="py-14 sm:py-16 md:py-20 bg-[#C2DCF5] text-[#10254D]"
      >
        <div className="container-x">
          <div className="reveal max-w-2xl mb-12 sm:mb-14">
            <h2
              id="how-it-works-heading"
              className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.15] text-[#10254D]"
            >
              What happens when you book
            </h2>
          </div>

          <HowItWorksSteps />
        </div>
      </section>

      {/* Contact Us - Direct Actions Only */}
      <section id="contact" aria-labelledby="contact-heading" className="bg-white">
        <HomeContactCard />
      </section>

      {/* Technical Journal (2 + 4 Editorial Grid) */}
      <section className="py-14 sm:py-16 md:py-20 bg-white">
        <div className="container-x">
          <div className="reveal flex flex-wrap items-baseline justify-between gap-4 mb-7">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#10254D] tracking-[-0.02em]">
              Technical Journal
            </h2>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3A6B] hover:text-[#10254D] underline underline-offset-4 decoration-[#1B3A6B]/30 hover:decoration-[#10254D] transition-colors"
            >
              <span>All articles</span>
              <HiOutlineArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {journalPosts.length > 0 && (
            <div className="space-y-8">
              {/* Top Row: 2 Large Featured Articles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {journalPosts.slice(0, 2).map((post, idx) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className={`reveal ${idx === 1 ? "delay-100" : ""} group block`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#F4F7FC] shadow-xs transition-shadow duration-300 group-hover:shadow-md">
                      <Image
                        src={post.featuredImage.url}
                        alt={post.featuredImage.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 620px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-3.5 text-xl sm:text-[22px] font-bold text-[#10254D] group-hover:text-[#1B3A6B] transition-colors leading-[1.28] tracking-[-0.015em]">
                      {post.title}
                    </h3>
                  </Link>
                ))}
              </div>

              {/* Bottom Row: 4 Compact Articles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {journalPosts.slice(2, 6).map((post, idx) => {
                  const delays = ["delay-75", "delay-150", "delay-200", "delay-300"];
                  return (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className={`reveal ${delays[idx] ?? ""} group block`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#F4F7FC] shadow-xs transition-shadow duration-300 group-hover:shadow-md">
                        <Image
                          src={post.featuredImage.url}
                          alt={post.featuredImage.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                      <h3 className="mt-3 text-[16px] sm:text-[17px] font-bold text-[#10254D] group-hover:text-[#1B3A6B] transition-colors leading-[1.3]">
                        {post.title}
                      </h3>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
