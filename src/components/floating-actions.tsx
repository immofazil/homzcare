"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { FaWhatsapp } from "react-icons/fa6";
import { HiOutlinePhone } from "react-icons/hi2";

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let armed = true;
    const onMouseLeave = (e: MouseEvent) => {
      if (!armed) return;
      const dismissedFlag = window.sessionStorage.getItem("homzcare_exit_dismissed");
      if (e.clientY <= 0 && !dismissedFlag) {
        setOpen(true);
        armed = false;
      }
    };

    const handleOpenQuickHelp = () => {
      setDismissed(false);
      setOpen(true);
    };

    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("open-quick-help", handleOpenQuickHelp);

    return () => {
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("open-quick-help", handleOpenQuickHelp);
    };
  }, []);

  useEffect(() => {
    if (!open || dismissed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDismissed(true);
        if (typeof window !== "undefined") {
          window.sessionStorage.setItem("homzcare_exit_dismissed", "1");
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, dismissed]);

  const close = () => {
    setOpen(false);
    setDismissed(true);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("homzcare_exit_dismissed", "1");
    }
  };

  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  return (
    <>
      {/* Floating Call & WhatsApp Icon Buttons (Bottom Right) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
        <a
          href={`tel:${siteConfig.phone.primary}`}
          aria-label="Call Homzcare"
          className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-navy text-white border border-white/20 shadow-[0_10px_26px_-6px_rgba(11,19,32,0.5)] hover:bg-navy-dark hover:scale-105 transition-all"
        >
          <HiOutlinePhone className="h-6 w-6" aria-hidden="true" />
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_26px_-6px_rgba(11,19,32,0.5)] hover:bg-[#1FB858] hover:scale-105 transition-all"
        >
          <FaWhatsapp className="h-7 w-7" aria-hidden="true" />
        </a>
      </div>

      {/* Quick Help Modal: phone and WhatsApp only */}
      {open && !dismissed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-help-title"
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1628]/70 backdrop-blur-[4px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-enter relative w-full max-w-[960px] lg:max-w-[1060px] min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] rounded-[28px] overflow-hidden bg-[#1B3A6B] text-white shadow-[0_32px_80px_-16px_rgba(8,18,38,0.65)] ring-1 ring-white/15 flex items-center"
          >
            {/* Base navy gradient */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, #214985 0%, #1B3A6B 48%, #142A4F 100%)",
              }}
              aria-hidden="true"
            />

            {/* Architectural villa artwork anchored bottom-right */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <Image
                src="/generated/quick-help-villa.jpg"
                alt=""
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1060px"
                className="object-cover object-right-bottom"
              />
            </div>

            {/* Desktop horizontal blend scrim */}
            <div
              className="hidden sm:block absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, #1B3A6B 0%, rgba(27,58,107,0.96) 33%, rgba(27,58,107,0.72) 48%, rgba(27,58,107,0.12) 66%, rgba(20,42,79,0) 100%)",
              }}
              aria-hidden="true"
            />

            {/* Mobile readability veil */}
            <div
              className="sm:hidden absolute inset-0 pointer-events-none bg-gradient-to-r from-[#1B3A6B]/95 via-[#1B3A6B]/85 to-[#142A4F]/55"
              aria-hidden="true"
            />

            {/* Subtle architectural grid overlay on left/lower-left */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.085) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.085) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
                maskImage:
                  "radial-gradient(ellipse 65% 85% at 18% 72%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 65% 85% at 18% 72%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
              }}
              aria-hidden="true"
            />

            {/* Close button */}
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-5 right-5 z-20 p-2 inline-flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M1.5 1.5L10.5 10.5M10.5 1.5L1.5 10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {/* Left foreground content */}
            <div className="relative z-10 w-full max-w-[520px] px-8 py-10 sm:px-14 sm:py-14">
              <h2
                id="quick-help-title"
                className="font-sans text-[38px] sm:text-[52px] lg:text-[60px] leading-[1.08] tracking-[-0.025em] text-white"
              >
                <span className="block">
                  <span className="font-normal">Need a </span>
                  <span className="font-extrabold">fast fix</span>
                </span>
                <span className="block font-normal">at home?</span>
              </h2>

              <div className="mt-8 sm:mt-10 flex flex-col items-start gap-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-6 min-w-[270px] sm:min-w-[295px] py-1 text-base sm:text-lg font-semibold text-white hover:text-emerald-300 transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                  <span
                    className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white text-[#1B3A6B] group-hover:bg-[#1F7A35] group-hover:text-white inline-flex items-center justify-center shrink-0 transition-all group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5.25 3.25L9 7L5.25 10.75"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </a>

                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="group inline-flex items-center justify-between gap-6 min-w-[270px] sm:min-w-[295px] py-1 text-base sm:text-lg font-semibold text-white hover:text-emerald-300 transition-colors"
                >
                  <span className="tabular-nums">Call {siteConfig.phone.primaryDisplay}</span>
                  <span
                    className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white text-[#1B3A6B] group-hover:bg-[#1F7A35] group-hover:text-white inline-flex items-center justify-center shrink-0 transition-all group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5.25 3.25L9 7L5.25 10.75"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
