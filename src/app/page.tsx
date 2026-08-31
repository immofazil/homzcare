import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { services, blogPosts } from "@/lib/data";
import { iconByKey } from "@/components/icon-map";
import { LeadForm } from "@/components/lead-form";
import {
  AreaLinks,
  CTASection,
  ProcessStep,
  RelatedServices,
  ServiceTile,
  TrustStrip,
  WhyCard,
  OfficialTrustBanner,
  OfficialTrustCards,
  HeroTrustBadges,
} from "@/components/sections";
import { ServicesAccordionSection } from "@/sections/ServicesAccordionSection";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { WhyHomzCare } from "@/sections/WhyHomzCare";
import { AreasWeServeSection } from "@/sections/AreasWeServeSection";
import {
  HiOutlineShieldCheck,
  HiOutlineClock,
  HiOutlineCurrencyDollar,
  HiOutlineCheckCircle,
  HiOutlinePhone,
  HiOutlineArrowRight,
  HiOutlineSparkles,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import { JsonLd, breadcrumbSchema, faqSchema, localBusinessSchema, organizationSchema } from "@/components/json-ld";

export const dynamic = "force-static";

const heroFAQs = [
  {
    q: "Are you licensed in Dubai?",
    a: "Yes. Homzcare is a licensed technical services company operating across Dubai, UAE.",
  },
  {
    q: "Do you offer same-day service?",
    a: "Yes. Same-day slots are available across all major Dubai communities. We confirm timing in writing before arrival.",
  },
  {
    q: "How is pricing handled?",
    a: "We give fixed-price quotes in writing after a quick phone or site assessment. We do not start work without your approval.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          localBusinessSchema(),
          breadcrumbSchema([{ name: "Home", url: siteConfig.url }]),
          faqSchema(heroFAQs),
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy text-white min-h-[calc(100vh-65px)] min-h-[calc(100dvh-65px)] flex items-center">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2000&q=80&auto=format&fit=crop')",
            }}
            aria-hidden
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(15,32,67,0.94) 0%, rgba(27,58,107,0.86) 50%, rgba(16,88,48,0.72) 100%)",
            }}
            aria-hidden
          />
        </div>
        <div className="relative container-x py-16 md:py-24 text-white w-full">
          <div className="max-w-3xl">
            <div className="hero-kicker hero-reveal">
              <span>Dubai</span>
              <span className="text-emerald-400/60 font-light mx-1 select-none" aria-hidden="true">|</span>
              <span>Licensed</span>
              <span className="text-emerald-400/60 font-light mx-1 select-none" aria-hidden="true">|</span>
              <span>24/7 Technical Services</span>
            </div>
            <h1 className="hero-reveal mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight">
              We Make Your Home <span className="text-emerald-400 font-extrabold tracking-tight inline-block drop-shadow-sm">Smarter</span>
            </h1>
            <p className="hero-reveal mt-5 text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
              Integrated smart solutions that bring comfort, security, efficiency, and control to your fingertips across Dubai. Licensed technical team on speed dial.
            </p>
            <div className="hero-reveal mt-8 flex flex-col sm:flex-row gap-3.5">
              <Link href="/contact" className="btn btn-primary !py-3.5 !px-6 text-base shadow-md">
                Get a Free Quote <HiOutlineArrowRight />
              </Link>
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="btn bg-white/10 backdrop-blur text-white border border-white/30 hover:bg-white hover:text-navy !py-3.5 !px-6 text-base"
              >
                <HiOutlinePhone /> Call Us Now: {siteConfig.phone.primaryDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Core Services Strip Carousel */}
      <section className="bg-soft/50 border-b border-line/70">
        <div className="container-x py-12 md:py-14">
          <ServicesCarousel />
        </div>
      </section>

      {/* Why HomzCare - 5 Promises with Alternating Layout */}
      <WhyHomzCare />

      {/* Services Accordion Gallery Section */}
      <ServicesAccordionSection />

      <section className="section bg-soft border-y border-line/70 overflow-hidden">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="reveal h-eyebrow">How It Works</h1>
            <h2 className="reveal delay-100 h-title">From call to clean-up, in four simple steps</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6 mt-10">
            <div className="reveal delay-100">
              <ProcessStep step="1" title="Tell us what you need" desc="WhatsApp, call, or submit a request. We listen first." />
            </div>
            <div className="reveal delay-200">
              <ProcessStep step="2" title="We diagnose & quote" desc="Clear, fixed pricing upfront before any work starts." />
            </div>
            <div className="reveal delay-300">
              <ProcessStep step="3" title="We execute cleanly" desc="Licensed technicians, proper tools, zero mess left behind." />
            </div>
            <div className="reveal delay-400">
              <ProcessStep step="4" title="Sign-off & warranty" desc="You inspect, approve, and get guaranteed peace of mind." />
            </div>
          </div>
        </div>
      </section>

      {/* Areas We Serve - Clean Editorial Directory */}
      <AreasWeServeSection />

      {/* Homzcare Technical Journal - Editorial Magazine Layout */}
      <section className="section bg-soft overflow-hidden">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-10 md:mb-12">
            <div className="reveal">
              <h1 className="h-eyebrow font-heading mb-1">TECHNICAL JOURNAL</h1>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy tracking-tight font-heading">
                Engineering Insights for Dubai Properties
              </h2>
            </div>
            <Link
              href="/blog"
              className="reveal delay-100 text-sm font-bold text-navy hover:text-green inline-flex items-center gap-1.5 font-heading"
            >
              <span>Explore all publications</span>
              <HiOutlineArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Editorial Magazine Split: Lead Story (Left) + Curated List (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT: Lead Featured Article (7 Cols) */}
            {blogPosts[0] && (
              <Link
                href={`/blog/${blogPosts[0].slug}`}
                className="lg:col-span-7 group flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden bg-navy shadow-sm group-hover:shadow-md transition-shadow mb-4">
                  <Image
                    src={blogPosts[0].featuredImage.url}
                    alt={blogPosts[0].featuredImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-60" />
                </div>

                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green font-heading mb-2">
                  <span>{blogPosts[0].category}</span>
                  <span className="text-line">•</span>
                  <span className="text-ink-mute font-medium">
                    {blogPosts[0].readTime}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-navy group-hover:text-green transition-colors leading-snug font-heading mb-2.5">
                  {blogPosts[0].title}
                </h3>

                <p className="text-sm sm:text-base text-ink-soft leading-relaxed font-sans line-clamp-3 mb-4">
                  {blogPosts[0].excerpt}
                </p>

                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-green group-hover:text-navy font-heading">
                  <span>Read Investigation</span>
                  <HiOutlineArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            )}

            {/* RIGHT: Curated Secondary Stories (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-line/60">
              {blogPosts.slice(1, 4).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group py-5 first:pt-0 last:pb-0 flex gap-4 items-start"
                >
                  {/* Side Thumbnail */}
                  <div className="relative w-24 sm:w-28 aspect-[4/3] rounded-xl overflow-hidden bg-navy/5 shrink-0 shadow-2xs">
                    <Image
                      src={post.featuredImage.url}
                      alt={post.featuredImage.alt}
                      fill
                      sizes="120px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Story Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-green font-heading mb-1">
                      <span>{post.category}</span>
                      <span className="text-line">•</span>
                      <span className="text-ink-mute font-medium lowercase">
                        {post.readTime}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-base font-bold text-navy group-hover:text-green transition-colors leading-snug font-heading line-clamp-2 mb-1">
                      {post.title}
                    </h4>

                    <p className="text-xs text-ink-soft font-sans line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Homzcare - Request a Callback */}
      <section className="section bg-white overflow-hidden">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h1 className="reveal h-eyebrow">Contact HomzCare</h1>
              <h2 className="reveal delay-100 h-title">Need expert property maintenance?</h2>
              <p className="reveal delay-200 h-sub mt-3">
                Contact our team today and tell us what you need. We typically respond within 30 minutes during business hours. From quick repairs to planned maintenance packages, we are here to help.
              </p>
              <div className="reveal delay-300 mt-6">
                <TrustStrip />
              </div>
              <div className="reveal delay-400 mt-6 flex flex-col sm:flex-row gap-3">
                <a href={`tel:${siteConfig.phone.primary}`} className="btn btn-outline">
                  <HiOutlinePhone /> Call Us: {siteConfig.phone.primaryDisplay}
                </a>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-navy"
                >
                  <FaWhatsapp /> WhatsApp Us
                </a>
              </div>
            </div>
            <div className="reveal delay-200">
              <LeadForm variant="callback" source="home-bottom" />
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
