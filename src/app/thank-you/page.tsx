import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data";
import { HiOutlinePhone, HiOutlineCheckCircle } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { iconByKey } from "@/components/icon-map";

export const metadata: Metadata = {
  title: "Thanks, we got your request | Homzcare",
  description: "Your request has been received. A Homzcare specialist will contact you shortly.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  const popular = ["ac-services", "cctv-security", "handyman"];
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Thank you", url: `${siteConfig.url}/thank-you` },
          ]),
        ]}
      />

      <section className="bg-soft">
        <div className="container-x py-16 md:py-24 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-green text-white text-3xl">
            <HiOutlineCheckCircle />
          </div>
          <h1 className="h-title text-3xl md:text-4xl mt-5">Thanks, we got your request.</h1>
          <p className="h-sub mt-3 mx-auto max-w-2xl">
            A Homzcare specialist will call you back shortly. For urgent jobs, call us directly
            or send a WhatsApp.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${siteConfig.phone.primary}`} className="btn btn-primary !py-3.5 !px-6 text-base">
              <HiOutlinePhone /> {siteConfig.phone.primaryDisplay}
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi Homzcare, I just submitted a request and need to confirm timing.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-navy !py-3.5 !px-6 text-base"
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <h2 className="h-title text-center">Meanwhile, here is what other Dubai residents are booking</h2>
          <div className="grid sm:grid-cols-3 gap-5 mt-8">
            {popular.map((slug) => {
              const s = services.find((x) => x.slug === slug);
              if (!s) return null;
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="card flex flex-col h-full">
                  <span className="h-10 w-10 inline-flex items-center justify-center rounded-md bg-soft text-navy text-2xl mb-3">
                    {iconByKey(s.iconKey)}
                  </span>
                  <h3 className="text-[17px] font-bold text-navy mb-1.5">{s.shortName}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed flex-1">{s.tagline}</p>
                  <span className="mt-3 text-sm font-semibold text-green">Learn more</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
