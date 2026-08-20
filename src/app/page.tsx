import Link from "next/link";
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
  TrustConstellation,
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
        <div className="relative container-x py-12 md:py-16 text-white w-full">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Headline, Subtext, CTAs */}
            <div className="lg:col-span-7 xl:col-span-7">
              <div className="hero-kicker reveal">
                <span className="text-green font-sans font-bold text-xs" aria-hidden="true">&bull;</span>
                <span>Dubai</span>
                <span className="text-green font-sans font-bold text-xs" aria-hidden="true">&bull;</span>
                <span>Licensed</span>
                <span className="text-green font-sans font-bold text-xs" aria-hidden="true">&bull;</span>
                <span>24/7 Technical Services</span>
              </div>
              <h1 className="reveal delay-100 mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
                We Make Your Home <span className="text-green font-['Orbitron',sans-serif] font-black tracking-wide inline-block drop-shadow-xs">Smarter</span>
              </h1>
              <p className="reveal delay-200 mt-5 text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
                Integrated smart solutions that bring comfort, security, efficiency, and control to your fingertips across Dubai. Licensed technical team on speed dial.
              </p>
              <div className="reveal delay-300 mt-8 flex flex-col sm:flex-row gap-3.5">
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

            {/* Right Column: High-Impact Trust Constellation HUD */}
            <div className="reveal delay-200 lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end">
              <TrustConstellation />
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
              <ProcessStep step="2" title="Get a clear quote" desc="Fixed price in writing with no hidden fees." />
            </div>
            <div className="reveal delay-300">
              <ProcessStep step="3" title="We arrive on time" desc="Punctual service as scheduled by skilled technicians." />
            </div>
            <div className="reveal delay-400">
              <ProcessStep step="4" title="Job done & clean" desc="Satisfaction guaranteed. We get it right or we fix it." />
            </div>
          </div>
        </div>
      </section>

      {/* Areas We Serve - Clean 5-Column Uniform Grid */}
      <AreasWeServeSection />

      <section className="section bg-soft overflow-hidden">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
            <div className="reveal">
              <h1 className="h-eyebrow">From the blog</h1>
              <h2 className="h-title">Practical guides for Dubai homeowners</h2>
            </div>
            <Link href="/blog" className="reveal delay-100 text-sm font-semibold text-navy hover:text-green inline-flex items-center gap-1">
              All articles <HiOutlineArrowRight />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {blogPosts.slice(0, 3).map((post, idx) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={`reveal delay-${(idx + 1) * 100} card flex flex-col h-full`}
              >
                <div className="text-[12px] font-semibold uppercase tracking-wide text-green mb-2">
                  {post.category}
                </div>
                <h3 className="text-[17px] font-bold text-navy leading-snug mb-2">{post.title}</h3>
                <p className="text-sm text-ink-soft leading-relaxed flex-1">{post.excerpt}</p>
                <div className="mt-4 text-[12px] text-ink-mute">
                  {post.readTime} &middot; {new Date(post.publishDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                </div>
              </Link>
            ))}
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
