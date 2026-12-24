import { siteConfig } from "@/lib/site-config";
import { HiOutlineArrowRight } from "react-icons/hi2";

export interface HomeContactCardProps {
  subtitle?: string;
  whatsappText?: string;
  emailSubject?: string;
  posterPrompt?: string;
}

export function HomeContactCard({
  subtitle = "Have a villa maintenance or smart home project in mind? Reach out and talk to our Dubai desk directly.",
  whatsappText = siteConfig.whatsappMessage,
  emailSubject,
  posterPrompt = "Have a villa job in mind?",
}: HomeContactCardProps = {}) {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    whatsappText
  )}`;
  const mailtoHref = emailSubject
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(emailSubject)}`
    : `mailto:${siteConfig.email}`;

  return (
    <div>
      {/* Top White Band: CONTACT US */}
      <div className="bg-white pt-14 sm:pt-16 pb-10 sm:pb-12">
        <div className="reveal container-x">
          <h2
            id="contact-heading"
            className="text-[clamp(2.8rem,7vw,5rem)] font-black uppercase tracking-[-0.03em] leading-[0.95] text-[#10254D]"
          >
            Contact Us
          </h2>
          <p className="mt-3 font-raleway text-sm sm:text-base text-[#334155] max-w-md leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Middle White Band: Clean 3-Column Contact Grid */}
      <div className="bg-white pt-2 pb-14 sm:pt-4 sm:pb-16">
        <div className="container-x">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {/* Column 1: Email */}
            <div className="reveal delay-75 flex flex-col h-full">
              <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-[-0.02em] text-[#10254D]">
                Email us
              </h3>
              <p className="mt-2.5 font-raleway text-sm text-[#475569] leading-relaxed">
                Send your inquiry, floor plan, or maintenance list to our Dubai desk.
              </p>
              <a
                href={mailtoHref}
                className="mt-3 inline-block font-raleway text-sm sm:text-[15px] font-semibold text-[#10254D] underline underline-offset-4 decoration-[#10254D]/30 hover:decoration-[#10254D] transition-colors self-start"
              >
                {siteConfig.email}
              </a>
              <div className="mt-auto pt-6">
                <a
                  href={mailtoHref}
                  className="group inline-flex items-center gap-2.5 rounded-[10px] bg-[#10254D] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#1B3A6B] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span>Send email</span>
                  <HiOutlineArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Column 2: WhatsApp */}
            <div className="reveal delay-150 flex flex-col h-full">
              <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-[-0.02em] text-[#10254D]">
                Chat on WhatsApp
              </h3>
              <p className="mt-2.5 font-raleway text-sm text-[#475569] leading-relaxed">
                Send a photo of the unit or room and get a scheduled arrival window directly from our dispatch desk.
              </p>
              <div className="mt-auto pt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-[10px] bg-[#10254D] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#1B3A6B] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span>Send message</span>
                  <HiOutlineArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Column 3: Phone */}
            <div className="reveal delay-200 flex flex-col h-full">
              <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-[-0.02em] text-[#10254D]">
                Call dispatch
              </h3>
              <p className="mt-2.5 font-raleway text-sm text-[#475569] leading-relaxed">
                {siteConfig.hours.weekday} ({siteConfig.hours.sunday}). 24/7 emergency support available.
              </p>
              <div className="mt-auto pt-6">
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="group inline-flex items-center gap-2.5 rounded-[10px] bg-[#10254D] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#1B3A6B] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md tabular-nums"
                >
                  <span>Call {siteConfig.phone.primaryDisplay}</span>
                  <HiOutlineArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Light Blue Poster Band: LET'S WORK TOGETHER. */}
      <div className="bg-[#C2DCF5] text-[#10254D] py-16 sm:py-20">
        <div className="reveal-scale container-x text-center">
          <p className="font-heading text-[clamp(2.4rem,8vw,6.2rem)] font-black uppercase tracking-[-0.03em] leading-[0.94] text-[#10254D]">
            Let&apos;s Work
            <br />
            Together.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 max-w-2xl mx-auto flex items-center justify-between gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-[#10254D] hover:text-[#1B3A6B] transition-colors"
          >
            <span className="shrink-0">{posterPrompt}</span>
            <span
              aria-hidden="true"
              className="relative flex-1 flex items-center h-3 text-[#10254D]/65 group-hover:text-[#10254D] transition-colors"
            >
              <span className="block w-full h-px bg-current mr-[0.5px] transition-all duration-300" />
              <span className="pointer-events-none absolute right-[1.5px] h-2 w-2 rotate-45 border-t border-r border-current transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="shrink-0 font-semibold text-[#10254D] group-hover:text-[#1B3A6B] underline underline-offset-4 decoration-[#10254D]/65 group-hover:decoration-[#10254D] transition-colors">
              Say hello
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default HomeContactCard;
