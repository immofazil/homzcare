import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlinePhone, HiOutlineMapPin } from "react-icons/hi2";
import { HiOutlineMail } from "react-icons/hi";

export function Footer() {
  return (
    <footer className="bg-navy text-white overflow-hidden">
      <div className="container-x py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="reveal">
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
              <div className="text-[17px] font-extrabold tracking-wide uppercase">Homzcare</div>
              <div className="text-[11px] text-white/70 -mt-0.5">Your home, our care.</div>
            </div>
          </Link>
          <p className="mt-4 text-sm text-white/80 leading-relaxed">
            Licensed smart home automation, CCTV security, Wi-Fi networking, and comprehensive property maintenance across Dubai, UAE.
          </p>
        </div>

        <div className="reveal delay-100">
          <h3 className="text-[15px] font-semibold mb-4">Services</h3>
          <ul className="space-y-2.5 text-sm text-white/80">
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

        <div className="reveal delay-200">
          <h3 className="text-[15px] font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li><Link href="/about" className="hover:text-green">About Homzcare</Link></li>
            <li><Link href="/services" className="hover:text-green">All Services</Link></li>
            <li><Link href="/areas-we-serve" className="hover:text-green">Areas We Serve</Link></li>
            <li><Link href="/blog" className="hover:text-green">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-green">Contact</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-green">Privacy Policy</Link></li>
            <li><Link href="/terms-conditions" className="hover:text-green">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div className="reveal delay-300">
          <h3 className="text-[15px] font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="text-white/90 text-sm font-semibold">
              Contact: {siteConfig.contactPerson}
            </li>
            <li className="flex items-start gap-2.5">
              <HiOutlinePhone className="mt-0.5 text-green text-base shrink-0" />
              <div>
                <a href={`tel:${siteConfig.phone.primary}`} className="hover:text-green font-medium block">
                  {siteConfig.phone.primaryDisplay} (Landline)
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <FaWhatsapp className="mt-0.5 text-green text-base shrink-0" />
              <div>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green font-medium block"
                >
                  {siteConfig.whatsappDisplay} (WhatsApp)
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <HiOutlineMail className="mt-0.5 text-green text-base shrink-0" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-green">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <HiOutlineMapPin className="mt-0.5 text-green text-base shrink-0" />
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
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[13px] text-white/70">
          <div>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-green">Privacy</Link>
            <Link href="/terms-conditions" className="hover:text-green">Terms</Link>
            <span>Dubai, UAE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
