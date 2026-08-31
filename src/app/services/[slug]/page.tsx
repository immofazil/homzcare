import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { services, serviceBySlug, areas } from "@/lib/data";
import { iconByKey } from "@/components/icon-map";
import {
  AreaLinks,
  CTASection,
  ProcessStep,
  RelatedServices,
  ServiceTile,
  TrustStrip,
  OfficialTrustBanner,
} from "@/components/sections";
import { LeadForm } from "@/components/lead-form";
import { JsonLd, breadcrumbSchema, faqSchema, localBusinessSchema, serviceSchema } from "@/components/json-ld";
import { HiOutlineCheckCircle, HiOutlinePhone, HiOutlineArrowRight } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> },
): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return { title: "Service not found" };
  return {
    title: `${s.name} | Homzcare Dubai`,
    description: `${s.tagline}. Licensed, insured technicians. Same-day service across Dubai. ${s.description}`,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();

  const pageUrl = `${siteConfig.url}/services/${s.slug}`;

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          serviceSchema(s.name, s.description, pageUrl),
          faqSchema(s.faqs),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Services", url: `${siteConfig.url}/services` },
            { name: s.shortName, url: pageUrl },
          ]),
        ]}
      />

      <section className="bg-soft border-b border-line overflow-hidden">
        <div className="container-x py-14 md:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="reveal h-eyebrow">{s.shortName}</h1>
              <h2 className="reveal delay-100 h-title">{s.name}</h2>
              <p className="reveal delay-200 h-sub mt-4">{s.hero}</p>
              <div className="reveal delay-300 mt-6">
                <TrustStrip />
              </div>
              <div className="reveal delay-400 mt-7 flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="btn btn-primary !py-3.5 !px-6 text-base">
                  Get a Free Quote <HiOutlineArrowRight />
                </Link>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="btn btn-outline !py-3.5 !px-6 text-base"
                >
                  <HiOutlinePhone /> {siteConfig.phone.primaryDisplay}
                </a>
              </div>
            </div>
            <div className="reveal delay-200 bg-white border border-line rounded-xl p-7 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="h-12 w-12 inline-flex items-center justify-center rounded-md bg-soft text-navy text-2xl">
                  {iconByKey(s.iconKey)}
                </span>
                <h2 className="text-xl font-bold text-navy">What is included</h2>
              </div>
              <ul className="mt-5 space-y-2.5">
                {s.included.map((item, idx) => (
                  <li key={item} className={`reveal delay-${(idx + 1) * 75} flex items-start gap-2.5 text-ink-soft text-[15px]`}>
                    <HiOutlineCheckCircle className="text-green mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="h-title">About this service</h2>
            <p className="h-sub mt-3">{s.intro}</p>

            <h2 className="h-title mt-10">How it works</h2>
            <div className="mt-5 grid sm:grid-cols-2 gap-5">
              {s.process.map((p) => (
                <ProcessStep key={p.step} step={p.step} title={p.title} desc={p.desc} />
              ))}
            </div>

            <h2 className="h-title mt-10">Why choose Homzcare for {s.shortName.toLowerCase()}</h2>
            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {s.why.map((w) => (
                <div key={w} className="flex items-start gap-2.5 p-3.5 rounded-md border border-line">
                  <HiOutlineCheckCircle className="text-green mt-0.5 shrink-0" />
                  <span className="text-ink-soft text-[15px]">{w}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 rounded-lg bg-soft border border-line">
              <h3 className="text-[15px] font-bold text-navy mb-1">Pricing transparency</h3>
              <p className="text-sm text-ink-soft">{s.pricing}</p>
            </div>
          </div>

          <div className="lg:col-span-1">
            <LeadForm variant="service" source={`service:${s.slug}`} serviceSlug={s.slug} />
            <div className="mt-6 p-5 rounded-lg bg-white border border-line">
              <h3 className="text-[15px] font-bold text-navy">Need it now?</h3>
              <p className="text-sm text-ink-soft mt-1">Same-day slots available across Dubai.</p>
              <div className="mt-3 flex flex-col gap-2">
                <a href={`tel:${siteConfig.phone.primary}`} className="btn btn-outline w-full">
                  <HiOutlinePhone /> Call
                </a>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hi Homzcare, I'd like a quote for ${s.shortName}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-navy w-full"
                >
                  <FaWhatsapp /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x">
          <h2 className="h-title">Related services</h2>
          <p className="h-sub mt-2">Many customers combine these services in one project.</p>
          <div className="mt-6">
            <RelatedServices slugs={s.related} />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <h2 className="h-title">Frequently asked questions</h2>
          <div className="mt-6 space-y-3">
            {s.faqs.map((f) => (
              <details key={f.q} className="group border border-line rounded-lg p-4 open:bg-soft">
                <summary className="cursor-pointer font-semibold text-navy flex items-center justify-between">
                  <span>{f.q}</span>
                  <span className="text-green text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-ink-soft text-[15px] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x">
          <h2 className="h-title">{s.shortName} across Dubai</h2>
          <p className="h-sub mt-2">We serve all major Dubai communities. Same-day service available.</p>
          <div className="mt-6">
            <AreaLinks />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
