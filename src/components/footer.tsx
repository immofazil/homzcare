"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data";
import { CookiePreferencesButton } from "@/components/CookieConsentBanner";
import { CTASection } from "@/components/sections";

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-navy text-white overflow-hidden">
      {/* CTA Banner shown only on the main homepage */}
      {pathname === "/" && <CTASection />}

      {/* Main Footer Directory */}
      <div className="container-x py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3 group" aria-label="Homzcare home">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm shrink-0 transition-transform group-hover:scale-105">
              <Image
                src="/logo-icon.svg"
                alt="Homzcare Logo"
                width={40}
                height={40}
                className="h-full w-auto object-contain"
              />
            </div>
            <div>
              <div className="text-[17px] font-extrabold tracking-wide uppercase font-montserrat text-white">Homzcare</div>
              <div className="text-[11px] text-white/70 -mt-0.5 font-sans">Your home, our care.</div>
            </div>
          </Link>
          <p className="mt-4 text-sm text-white/80 leading-relaxed font-sans">
            Licensed smart home automation, CCTV security, Wi-Fi networking, and comprehensive property maintenance across Dubai, UAE.
          </p>
        </div>

        <div>
          <h3 className="text-[15px] font-bold mb-4 font-heading text-white tracking-tight">Services</h3>
          <ul className="space-y-2.5 text-sm text-white/80 font-sans">
            {services.slice(0, 8).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="hover:text-green transition-colors"
                >
                  {s.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[15px] font-bold mb-4 font-heading text-white tracking-tight">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-white/80 font-sans">
            <li><Link href="/about" className="hover:text-green transition-colors">About Homzcare</Link></li>
            <li><Link href="/services" className="hover:text-green transition-colors">All Services</Link></li>
            <li><Link href="/areas-we-serve" className="hover:text-green transition-colors">Areas We Serve</Link></li>
            <li><Link href="/blog" className="hover:text-green transition-colors">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-green transition-colors">Contact</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-green transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms-conditions" className="hover:text-green transition-colors">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[15px] font-bold mb-4 font-heading text-white tracking-tight">Contact</h3>
          <ul className="space-y-3 text-sm text-white/80 font-sans">
            <li className="text-white/90 text-sm font-semibold font-heading">
              Contact: {siteConfig.contactPerson}
            </li>
            <li>
              <a href={`tel:${siteConfig.phone.primary}`} className="hover:text-green font-medium block transition-colors">
                {siteConfig.phone.primaryDisplay} (Landline)
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green font-medium block transition-colors"
              >
                {siteConfig.whatsappDisplay} (WhatsApp)
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-green transition-colors">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <span>
                {siteConfig.address.line1}<br />
                {siteConfig.address.line2}<br />
                {siteConfig.address.city}, UAE
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[13px] text-white/70 font-sans">
          <div>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-green transition-colors">Privacy</Link>
            <Link href="/terms-conditions" className="hover:text-green transition-colors">Terms</Link>
            <CookiePreferencesButton />
            <span>Dubai, UAE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
