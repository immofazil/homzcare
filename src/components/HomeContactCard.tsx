import { siteConfig } from "@/lib/site-config";
import { HiOutlineArrowRight, HiOutlinePhone, HiOutlineEnvelope } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";

export function HomeContactCard() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  return (
    <div>
      {/* Top White Band: CONTACT US */}
      <div className="bg-white pt-14 sm:pt-16 pb-10 sm:pb-12">
        <div className="container-x">
          <h2
            id="contact-heading"
            className="text-[clamp(2.8rem,7vw,5rem)] font-black uppercase tracking-[-0.03em] leading-[0.95] text-[#111111]"
          >
            Contact Us
          </h2>
          <p className="mt-3 font-plex text-sm sm:text-base text-[#333333] max-w-md leading-relaxed">
            Have a villa maintenance or smart home project in mind? Reach out and talk to our Dubai desk directly.
          </p>
        </div>
      </div>

      {/* Middle Light-Gray Band: 3-Column Asymmetric Contact Grid */}
      <div className="bg-[#F5F5F5] py-12 sm:py-16">
        <div className="container-x">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left: GET IN TOUCH + Large Email */}
            <div className="lg:col-span-6">
              <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
                Get in touch
              </h3>
              <p className="mt-2 font-plex text-sm text-[#444444] max-w-sm leading-relaxed">
                Serving private villas across Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha, and Palm Jumeirah.
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-5 inline-block text-[clamp(1.25rem,2.6vw,2.1rem)] font-black uppercase tracking-[-0.02em] text-[#111111] hover:opacity-70 transition-opacity break-all"
              >
                {siteConfig.email}
              </a>
              <p className="mt-3 font-plex text-xs sm:text-sm text-[#555555]">
                {siteConfig.address.full}
              </p>
            </div>

            {/* Middle: Two Stacked Direct Action Blocks */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
                  Chat on WhatsApp
                </h3>
                <p className="mt-2 font-plex text-sm text-[#444444] max-w-sm leading-relaxed">
                  Send a photo of the unit or room and get a scheduled arrival window directly from our dispatch desk.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex items-center gap-2.5 rounded-full bg-[#111111] px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#333333] transition-colors"
                >
                  <span>Send message</span>
                  <HiOutlineArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
                  Call dispatch
                </h3>
                <p className="mt-2 font-plex text-sm text-[#444444] max-w-sm leading-relaxed">
                  {siteConfig.hours.weekday} ({siteConfig.hours.sunday}). 24/7 emergency support available.
                </p>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="group mt-4 inline-flex items-center gap-2.5 rounded-full bg-[#111111] px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#333333] transition-colors"
                >
                  <span>Call {siteConfig.phone.primaryDisplay}</span>
                  <HiOutlineArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Right: Vertical Circular Icon Rail */}
            <div className="lg:col-span-1 flex lg:flex-col items-center lg:items-end gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={`tel:${siteConfig.phone.primary}`}
                aria-label={`Call ${siteConfig.phone.primaryDisplay}`}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EBEBEB] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              >
                <HiOutlinePhone className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label={`Email ${siteConfig.email}`}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EBEBEB] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              >
                <HiOutlineEnvelope className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Matte Black Poster Band: LET'S WORK TOGETHER. */}
      <div className="bg-[#141414] text-white py-16 sm:py-20">
        <div className="container-x text-center">
          <p className="text-[clamp(2.4rem,8vw,6.2rem)] font-black uppercase tracking-[-0.03em] leading-[0.94] text-[#E2E4E9]">
            Let&apos;s Work
            <br />
            Together.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 max-w-2xl mx-auto flex items-center justify-between gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-[#E2E4E9] hover:text-white transition-colors"
          >
            <span className="shrink-0">Have a villa job in mind?</span>
            <span
              aria-hidden="true"
              className="flex-1 h-px bg-[#E2E4E9]/60 group-hover:bg-white transition-colors"
            />
            <span className="shrink-0 inline-flex items-center gap-1.5 font-semibold text-[#E2E4E9] group-hover:text-white transition-colors">
              <span>Say hello</span>
              <HiOutlineArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default HomeContactCard;
