import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { CTASection, TrustStrip, OfficialTrustBanner } from "@/components/sections";
import { LeadForm } from "@/components/lead-form";
import { JsonLd, breadcrumbSchema, localBusinessSchema, organizationSchema } from "@/components/json-ld";
import { HiOutlineShieldCheck, HiOutlineClock, HiOutlineStar, HiOutlineUsers, HiOutlineCheckCircle } from "react-icons/hi2";

export const metadata: Metadata = {
  title: "About Homzcare | Dubai Smart Home & Maintenance Specialists",
  description:
    "Homzcare is a licensed Dubai smart home and technical services company. CCTV & surveillance, smart lighting, access control, home automation, AC energy, and 24/7 maintenance support.",
  alternates: { canonical: "/about" },
};

const stats = [
  { value: "Licensed", label: "Dubai certified", icon: <HiOutlineShieldCheck /> },
  { value: "24/7", label: "Support available", icon: <HiOutlineClock /> },
  { value: "30 min", label: "Average response", icon: <HiOutlineClock /> },
  { value: "100%", label: "Satisfaction guarantee", icon: <HiOutlineStar /> },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "About", url: `${siteConfig.url}/about` },
          ]),
        ]}
      />

      <section className="bg-soft border-b border-line overflow-hidden">
        <div className="container-x py-14 md:py-20">
          <div className="max-w-3xl">
            <h1 className="reveal h-eyebrow">About Homzcare</h1>
            <h2 className="reveal delay-100 h-title">We Make Your Home Smarter</h2>
            <p className="reveal delay-200 h-sub mt-4">
              Integrated smart solutions that bring comfort, security, efficiency, and control to your fingertips across Dubai. Licensed technical services team for CCTV, smart lighting, access control, home automation, AC energy, and 24/7 maintenance.
            </p>
            <div className="reveal delay-300 mt-6">
              <TrustStrip />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white overflow-hidden">
        <div className="container-x grid lg:grid-cols-5 gap-10">
          <div className="reveal lg:col-span-3">
            <h2 className="h-title">Why Homzcare</h2>
            <p className="h-sub mt-3">
              We make Dubai homes smarter, safer, and easier to live in. Whether you need a full smart home automation system, 4K CCTV security, whole-villa Wi-Fi networking, an emergency AC repair, or a customized annual maintenance contract, we&apos;ve got you covered.
            </p>
            <p className="h-sub mt-3">
              Under the leadership of Mr. Rizwan Nasir, our certified technicians arrive on time, provide transparent written estimates with zero hidden fees, and deliver quality workmanship backed by our satisfaction guarantee.
            </p>
            <h2 className="h-title mt-10">Our Promise</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-3">
              {[
                "Reliability & On Time - Punctual service, as scheduled",
                "Quality Work - Skilled Technicians, top-tier results",
                "Transparent Pricing - No hidden fees, clear estimates",
                "Satisfaction Guaranteed - We get it right, or we fix it",
                "24/7 Emergency Support - Help when you need it most",
              ].map((v, i) => (
                <li key={v} className={`reveal delay-${(i + 1) * 75} flex items-start gap-2.5 text-ink-soft`}>
                  <HiOutlineCheckCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal delay-200 lg:col-span-2">
            <div
              className="rounded-xl overflow-hidden h-full min-h-[320px] bg-cover bg-center shadow-md"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=1200&q=80&auto=format&fit=crop')",
              }}
              aria-label="Homzcare technician on site in Dubai"
            />
          </div>
        </div>
      </section>

      <section className="section bg-soft overflow-hidden">
        <div className="container-x">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, idx) => (
              <div key={s.label} className={`reveal delay-${(idx + 1) * 100} card text-center`}>
                <div className="h-10 w-10 inline-flex items-center justify-center rounded-md bg-soft text-navy text-xl mx-auto mb-3">
                  {s.icon}
                </div>
                <div className="text-3xl font-extrabold text-navy">{s.value}</div>
                <div className="text-sm text-ink-soft mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="h-title">Get a quote in 30 minutes</h2>
            <p className="h-sub mt-3">
              Tell us about your home or business. A Homzcare specialist calls you back with a
              written quote and available slots.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="btn btn-primary">Contact the team</Link>
              <Link href="/services" className="btn btn-outline">See all services</Link>
            </div>
          </div>
          <LeadForm variant="quote" source="about" />
        </div>
      </section>

      <CTASection />
    </>
  );
}
