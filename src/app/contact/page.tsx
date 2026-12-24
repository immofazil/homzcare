import type { Metadata } from "next";
import Image from "next/image";
import { HiArrowRight } from "react-icons/hi2";
import { siteConfig } from "@/lib/site-config";
import {
  JsonLd,
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
} from "@/components/json-ld";
import { ContactFaq, type ContactFaqItem } from "./ContactFaq";

export const metadata: Metadata = {
  title: "Contact Us - Free Quotation via WhatsApp, Phone or Email",
  description:
    "Contact Homzcare in Dubai via WhatsApp, Phone, or Email for a free quotation on AC maintenance, smart home automation, CCTV, electrical, plumbing, and villa care.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us - Free Quotation via WhatsApp, Phone or Email",
    description:
      "Reach Homzcare via WhatsApp, Phone, or Email for a free, no-obligation quotation and same-day dispatch across Dubai.",
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Homzcare Smart Home Technical Services Dubai - Contact Us",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us - Free Quotation via WhatsApp, Phone or Email",
    description:
      "Contact Homzcare via WhatsApp, Phone, or Email for a free quotation across Dubai.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

const CONTACT_FAQS: ContactFaqItem[] = [
  {
    q: "Is requesting a quotation from Homzcare completely free?",
    a: "Yes. Every quotation is 100% free with zero obligation. Reach out via WhatsApp, phone, or email with a short description of your service need, and our team will send you a clear, transparent estimate before any work begins.",
  },
  {
    q: "Can I get a quotation via Email, WhatsApp, or Phone?",
    a: `Yes. All three contact channels are open for free quotations and bookings, and our coordinators will respond accordingly through whichever channel you prefer. WhatsApp (${siteConfig.whatsappDisplay}) is ideal for sharing photos for quick estimates, Phone (${siteConfig.phone.primaryDisplay}) connects you directly to our desk, and Email (${siteConfig.email}) is best for detailed villa lists or annual maintenance proposals.`,
  },
  {
    q: "What are your office hours and how soon will I receive a response?",
    a: `Our office and quotation desk are open ${siteConfig.hours.weekday} and ${siteConfig.hours.sunday}. Phone calls are answered immediately during office hours, WhatsApp messages typically receive a reply within minutes, and email inquiries are answered within the same business day.`,
  },
  {
    q: "What details should I include when contacting you for a quote?",
    a: "Simply share your Dubai community or villa area, the issue or service required, and your preferred time window. Sending a quick photo or short video on WhatsApp or by email helps us give you an accurate fixed-price quotation right away.",
  },
];

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    "Hello Homzcare, I would like to request a free quotation for my home in Dubai."
  )}`;
  const emailUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    "Free Quotation Request - Homzcare Dubai"
  )}`;
  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Tamani+Arts+Offices+Business+Bay+Dubai";

  return (
    <div className="min-h-screen bg-white text-[#10254D] font-sans">
      {/* JSON-LD Structured Data */}
      <JsonLd
        data={[
          localBusinessSchema(),
          faqSchema(CONTACT_FAQS),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Contact", url: `${siteConfig.url}/contact` },
          ]),
        ]}
      />

      {/* =========================================================================
          1. HERO BANNER (Matching Services, About & Areas We Serve Pages)
          ========================================================================= */}
      <section className="relative overflow-hidden bg-navy text-white py-14 sm:py-18 lg:py-22 min-h-[290px] sm:min-h-[340px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/generated/hero-blog.jpg"
            alt="Luxury modern Dubai villa serviced by Homzcare"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-[1.03]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0C1F3E]/82 via-[#10254D]/80 to-[#091832]/92"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 container-x text-center max-w-3xl mx-auto">
          <h1 className="hero-reveal text-4xl sm:text-5xl md:text-[54px] font-bold font-heading text-white tracking-tight leading-tight">
            Contact Us
          </h1>
          <p className="hero-reveal anim-delay-150 mt-4 text-base sm:text-lg text-slate-100/95 font-sans leading-relaxed max-w-2xl mx-auto">
            Reach out via WhatsApp, phone, or email for a free quotation. All
            three channels are open, and our team will respond accordingly.
          </p>
        </div>
      </section>

      {/* =========================================================================
          2. DIRECT CONTACT CHANNELS & OFFICE HOURS (Open, Cardless, Iconless Layout)
          ========================================================================= */}
      <section className="bg-[#F4F7FC] py-14 sm:py-18 lg:py-22">
        <div className="container-x max-w-6xl mx-auto">
          <div className="reveal text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#10254D] tracking-tight leading-tight">
              Get Your Free Quotation
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
              Choose whichever contact method suits you best. Every inquiry
              receives a prompt response from our Dubai desk.
            </p>
          </div>

          {/* 3 Clean Open Contact Columns (No Cards, No Symbols) */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-300/70 border-y border-slate-300/70">
            {/* 1. WhatsApp */}
            <div className="reveal py-8 md:py-9 md:pr-8 lg:pr-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold font-heading text-[#10254D]">
                  WhatsApp
                </h3>
                <p className="mt-3 text-lg font-semibold text-[#10254D] tabular-nums">
                  {siteConfig.whatsappDisplay}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 bg-[#1F7A35] hover:bg-[#17612A] text-white font-sans text-sm font-semibold px-6 py-3 rounded-[10px] transition-colors duration-200"
                >
                  <span>Open WhatsApp</span>
                  <HiArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* 2. Phone */}
            <div className="reveal delay-100 py-8 md:py-9 md:px-8 lg:px-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold font-heading text-[#10254D]">
                  Phone
                </h3>
                <div className="mt-3 space-y-2 tabular-nums">
                  <p className="flex items-baseline gap-2.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 w-14 shrink-0">
                      Office
                    </span>
                    <span className="text-lg font-semibold text-[#10254D]">
                      {siteConfig.phone.primaryDisplay}
                    </span>
                  </p>
                  <p className="flex items-baseline gap-2.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 w-14 shrink-0">
                      Mobile
                    </span>
                    <span className="text-lg font-semibold text-[#10254D]">
                      {siteConfig.phone.mobileDisplay}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="group inline-flex items-center justify-center gap-1.5 bg-[#10254D] hover:bg-[#193A73] text-white font-sans text-sm font-semibold px-5 py-3 rounded-[10px] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Call Office</span>
                  <HiArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={`tel:${siteConfig.phone.mobile}`}
                  className="inline-flex items-center justify-center bg-[#E3F0FC] hover:bg-[#CFE4F9] text-[#1557A0] hover:text-[#10254D] border border-[#8CBCEB] font-sans text-sm font-semibold px-5 py-3 rounded-[10px] transition-colors duration-200 whitespace-nowrap"
                >
                  Call Mobile
                </a>
              </div>
            </div>

            {/* 3. Email */}
            <div className="reveal delay-200 py-8 md:py-9 md:pl-8 lg:pl-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold font-heading text-[#10254D]">
                  Email
                </h3>
                <p className="mt-3 text-lg font-semibold text-[#10254D] break-all">
                  {siteConfig.email}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={emailUrl}
                  className="group inline-flex items-center justify-center gap-2 bg-[#E3F0FC] hover:bg-[#CFE4F9] text-[#1557A0] hover:text-[#10254D] border border-[#8CBCEB] hover:border-[#5C9FE0] font-sans text-sm font-semibold px-6 py-3 rounded-[10px] transition-colors duration-200"
                >
                  <span>Send Email</span>
                  <HiArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Open Office Hours & Head Office Row (No Cards, No Symbols) */}
          <div className="reveal pt-10 sm:pt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Office Hours */}
            <div>
              <h3 className="text-lg font-bold font-heading text-[#10254D]">
                Office Hours
              </h3>
              <div className="mt-2.5 space-y-1 text-sm sm:text-[15px] text-slate-600 font-sans tabular-nums">
                <p className="font-semibold text-[#10254D]">
                  {siteConfig.hours.weekday}
                </p>
                <p>{siteConfig.hours.sunday}</p>
              </div>
            </div>

            {/* Head Office */}
            <div>
              <h3 className="text-lg font-bold font-heading text-[#10254D]">
                Head Office
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
                {siteConfig.address.city}, UAE
              </p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1557A0] hover:text-[#10254D] transition-colors"
              >
                <span>Get Directions</span>
                <HiArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. FREQUENTLY ASKED QUESTIONS (Contact & Free Quotation Focus)
          ========================================================================= */}
      <section className="bg-white py-14 sm:py-18 lg:py-22">
        <div className="container-x max-w-4xl mx-auto">
          <div className="reveal text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#10254D] tracking-tight leading-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="reveal">
            <ContactFaq items={CONTACT_FAQS} />
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. FULL-WIDTH GOOGLE MAP SECTION (Preserved at Bottom)
          ========================================================================= */}
      <section
        id="office-map"
        aria-label="Homzcare Dubai Office Location Map"
        className="w-full bg-slate-100 border-t border-slate-200"
      >
        <div className="w-full h-[400px] sm:h-[460px] relative">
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
    </div>
  );
}
