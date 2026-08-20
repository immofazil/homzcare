import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { LeadForm } from "@/components/lead-form";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { HiOutlinePhone, HiOutlineMapPin, HiOutlineClock, HiOutlineShieldCheck } from "react-icons/hi2";
import { HiOutlineMail } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Contact Homzcare | Get a Free Quote in Dubai",
  description:
    "Contact Homzcare for smart home, CCTV, electrical, AC, plumbing, and handyman services in Dubai. We respond within 30 minutes during business hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Contact", url: `${siteConfig.url}/contact` },
          ]),
        ]}
      />

      <section className="bg-soft border-b border-line overflow-hidden">
        <div className="container-x py-14 md:py-20">
          <div className="max-w-3xl">
            <h1 className="reveal h-eyebrow">Contact</h1>
            <h2 className="reveal delay-100 h-title">Get in touch with Homzcare</h2>
            <p className="reveal delay-200 h-sub mt-4">
              Call, WhatsApp, email, or use the form below. We respond within 30 minutes during
              business hours, 7 days a week.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white overflow-hidden">
        <div className="container-x grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Contact Details & Fast Response Promise */}
          <div className="reveal delay-100 lg:col-span-5 h-full">
            <div className="h-full rounded-2xl border border-line bg-white p-6 sm:p-8 shadow-[0_8px_30px_-12px_rgba(27,58,107,0.12)] flex flex-col justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-navy">Reach us directly</h2>
                <p className="mt-1.5 text-sm text-ink-soft">
                  Contact: <span className="font-semibold text-navy">{siteConfig.contactPerson}</span>
                </p>

                <ul className="mt-6 space-y-4 text-sm">
                  <li className="flex items-start gap-3.5">
                    <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-soft text-navy text-lg shrink-0 mt-0.5">
                      <HiOutlinePhone />
                    </span>
                    <div>
                      <a href={`tel:${siteConfig.phone.primary}`} className="font-bold text-navy hover:text-green text-base block transition-colors">
                        {siteConfig.phone.primaryDisplay}
                      </a>
                      <p className="text-ink-soft text-xs mt-0.5">Landline: Call our office directly</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366] text-xl shrink-0 mt-0.5">
                      <FaWhatsapp />
                    </span>
                    <div>
                      <a
                        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-navy hover:text-green text-base block transition-colors"
                      >
                        {siteConfig.whatsappDisplay} <span className="text-xs font-semibold text-green">(WhatsApp)</span>
                      </a>
                      <p className="text-ink-soft text-xs mt-0.5">Fastest way to get a quote & dispatch</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-soft text-navy text-lg shrink-0 mt-0.5">
                      <HiOutlineMail />
                    </span>
                    <div>
                      <a href={`mailto:${siteConfig.email}`} className="font-semibold text-navy hover:text-green text-sm block transition-colors">
                        {siteConfig.email}
                      </a>
                      <p className="text-ink-soft text-xs mt-0.5">We reply the same business day</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-soft text-navy text-lg shrink-0 mt-0.5">
                      <HiOutlineMapPin />
                    </span>
                    <div>
                      <p className="font-semibold text-navy text-sm">{siteConfig.address.line1}, {siteConfig.address.line2}</p>
                      <p className="text-ink-soft text-xs mt-0.5">{siteConfig.address.city}, UAE</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-soft text-navy text-lg shrink-0 mt-0.5">
                      <HiOutlineClock />
                    </span>
                    <div>
                      <p className="font-semibold text-navy text-sm">Business hours</p>
                      <p className="text-ink-soft text-xs mt-0.5">{siteConfig.hours.weekday} &middot; {siteConfig.hours.sunday}</p>
                      <p className="text-green text-xs font-semibold mt-0.5">{siteConfig.hours.emergency}</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Bottom Fast Response Guarantee Section */}
              <div className="mt-8 pt-6 border-t border-line/70">
                <div className="flex items-start gap-3.5">
                  <span className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 text-lg shrink-0 mt-0.5 border border-emerald-500/20">
                    <HiOutlineShieldCheck className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-bold text-navy text-sm sm:text-[15px]">
                      Fast Response Guarantee
                    </h3>
                    <p className="text-ink-soft text-xs mt-1 leading-relaxed">
                      Certified technical team on standby across Dubai for emergency dispatch and same-day assessments.
                    </p>
                    <div className="mt-3.5 inline-flex items-center text-xs font-semibold text-navy bg-soft px-3 py-1.5 rounded-lg border border-line/80">
                      <span>Average callback within 30 minutes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Send Us a Message Form */}
          <div className="reveal delay-200 lg:col-span-7 h-full">
            <LeadForm variant="contact" source="contact" />
          </div>
        </div>
      </section>

      <section className="bg-soft overflow-hidden">
        <div className="container-x py-10">
          <h2 className="reveal h-title">Visit us</h2>
          <p className="reveal delay-100 h-sub mt-2">{siteConfig.address.full}</p>
          <div className="reveal delay-200 mt-5 rounded-xl overflow-hidden border border-line shadow-xs">
            <iframe
              title="Homzcare office location on map"
              src={siteConfig.address.mapEmbedUrl}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
