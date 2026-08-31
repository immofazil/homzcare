import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { HiOutlinePhone, HiOutlineArrowRight } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";

export default function NotFound() {
  return (
    <section className="bg-soft min-h-[70vh] flex items-center">
      <div className="container-x py-20 text-center max-w-2xl">
        <div className="text-[80px] font-extrabold text-navy leading-none">404</div>
        <h1 className="h-title text-2xl md:text-3xl mt-3">Page not found</h1>
        <p className="h-sub mt-3 mx-auto">
          The page you are looking for has moved or no longer exists. Try one of the links below
          or call us directly.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn btn-primary">Back to home <HiOutlineArrowRight /></Link>
          <Link href="/services" className="btn btn-outline">All services</Link>
          <a href={`tel:${siteConfig.phone.primary}`} className="btn btn-outline">
            <HiOutlinePhone /> {siteConfig.phone.primaryDisplay}
          </a>
        </div>
        <div className="mt-6">
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy font-semibold hover:text-green inline-flex items-center gap-1"
          >
            <FaWhatsapp /> Or chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
