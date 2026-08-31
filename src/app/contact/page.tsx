import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { ContactForm } from "./ContactForm";
import {
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlineClock,
  HiOutlineEnvelope,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Contact Us | Homzcare Dubai Smart Home & Technical Services",
  description:
    "Contact Homzcare for licensed CCTV, smart home automation, AC & climate management, electrical, and 24/7 residential villa maintenance across Dubai. Rapid 30-minute response.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | Homzcare Dubai Smart Home & Technical Services",
    description:
      "Same-day technical service across Dubai. Speak with certified engineers for transparent quotes and rapid dispatch.",
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Homzcare Smart Home Technical Services Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Homzcare Dubai",
    description: "Get in touch with certified technicians across Dubai for same-day service.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-500 selection:text-white">
      {/* JSON-LD Structured Data */}
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Contact", url: `${siteConfig.url}/contact` },
          ]),
        ]}
      />

      {/* =========================================================================
          1. HERO HEADER SECTION (Dark cinematic background, centered title)
          ========================================================================= */}
      <section className="relative overflow-hidden bg-navy text-white pt-20 pb-44 sm:pt-24 sm:pb-52 md:pt-28 md:pb-60">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=85&auto=format&fit=crop"
            alt="Luxury modern Dubai villa with smart home automation and technical engineering"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center transform scale-105"
          />
          {/* Subtle Dark Gradient Overlay for Maximum Readability */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0e2444]/80 via-[#102a50]/75 to-[#0b1b33]/90"
            aria-hidden="true"
          />
        </div>

        {/* Hero Centered Content */}
        <div className="relative z-10 container-x text-center max-w-3xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
            Contact us
          </h1>
          <p className="text-base sm:text-lg text-slate-200/90 font-normal leading-relaxed max-w-2xl mx-auto">
            Homzcare is ready to provide the right smart home & maintenance solution according to your needs
          </p>
        </div>
      </section>

      {/* =========================================================================
          2. FLOATING WHITE CARD (Get in touch + Send us a message)
          ========================================================================= */}
      <section className="container-x px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto -mt-32 sm:-mt-40 md:-mt-48 relative z-20 bg-white rounded-3xl p-6 sm:p-10 md:p-14 shadow-[0_25px_70px_-15px_rgba(16,42,80,0.12)] border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            
            {/* LEFT COLUMN: Get in touch */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight mb-2">
                  Get in touch
                </h2>
                <p className="text-sm text-slate-500 font-normal leading-relaxed mb-8">
                  Contact our certified technical team for fast assessments, transparent quotes, and same-day dispatch across Dubai.
                </p>

                {/* Circular Icon Info Rows */}
                <div className="space-y-6">
                  {/* Head Office */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-navy text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5" aria-hidden="true">
                      <HiOutlineMapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-navy mb-0.5">Head Office</h3>
                      <p className="text-sm text-slate-600 leading-snug">
                        {siteConfig.address.line1}, {siteConfig.address.line2}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{siteConfig.address.city}, UAE</p>
                    </div>
                  </div>

                  {/* Email Us */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-navy text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5" aria-hidden="true">
                      <HiOutlineEnvelope className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-navy mb-0.5">Email Us</h3>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-sm font-semibold text-slate-700 hover:text-green transition-colors block"
                      >
                        {siteConfig.email}
                      </a>
                      <p className="text-xs text-slate-400 mt-0.5">We reply the same business day</p>
                    </div>
                  </div>

                  {/* Call Us / Landline */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-navy text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5" aria-hidden="true">
                      <HiOutlinePhone className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-navy mb-0.5">Call Us</h3>
                      <a
                        href={`tel:${siteConfig.phone.primary}`}
                        className="text-sm font-semibold text-slate-700 hover:text-green transition-colors block"
                      >
                        Phone: {siteConfig.phone.primaryDisplay}
                      </a>
                      <a
                        href={`tel:${siteConfig.phone.mobile}`}
                        className="text-xs text-slate-500 hover:text-green transition-colors block mt-0.5"
                      >
                        Mobile: {siteConfig.phone.mobileDisplay}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5" aria-hidden="true">
                      <FaWhatsapp className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-navy mb-0.5">WhatsApp</h3>
                      <a
                        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors block"
                      >
                        {siteConfig.whatsappDisplay} <span className="text-xs font-normal text-slate-500">(Fastest)</span>
                      </a>
                      <p className="text-xs text-slate-400 mt-0.5">Instant quotes and technician dispatch</p>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-navy text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5" aria-hidden="true">
                      <HiOutlineClock className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-navy mb-0.5">Business Hours</h3>
                      <p className="text-sm text-slate-600 leading-snug">
                        {siteConfig.hours.weekday}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{siteConfig.hours.sunday}</p>
                      <p className="text-xs font-semibold text-emerald-600 mt-0.5">{siteConfig.hours.emergency}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Send us a message */}
            <div className="lg:col-span-7 lg:pl-4">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          3. FULL-WIDTH MAP SECTION (Matching Reference Bottom Map)
          ========================================================================= */}
      <section className="w-full bg-slate-100 border-t border-slate-200">
        <div className="w-full h-[400px] sm:h-[450px] relative">
          <iframe
            title="Homzcare office location on Google Maps in Business Bay Dubai"
            src={siteConfig.address.mapEmbedUrl}
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0 }}
            allowFullScreen
          />
        </div>
      </section>
    </main>
  );
}
