"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlinePhone, HiOutlineX } from "react-icons/hi";

export function FloatingActions() {
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const dismissedFlag = window.sessionStorage.getItem("homzcare_exit_dismissed");
    if (dismissedFlag) setDismissed(true);

    let armed = true;
    const onMouseLeave = (e: MouseEvent) => {
      if (!armed) return;
      if (e.clientY <= 0 && !dismissedFlag) {
        setShowExitIntent(true);
        armed = false;
      }
    };
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  const close = () => {
    setShowExitIntent(false);
    setDismissed(true);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("homzcare_exit_dismissed", "1");
    }
  };

  return (
    <>
      <a
        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform"
      >
        <FaWhatsapp className="text-2xl" />
      </a>
      <a
        href={`tel:${siteConfig.phone.primary}`}
        aria-label="Call Homzcare"
        className="fixed bottom-5 left-5 z-40 md:hidden inline-flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lg hover:bg-navy-dark transition-colors"
      >
        <HiOutlinePhone className="text-2xl" />
      </a>

      {showExitIntent && !dismissed && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
        >
          <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-3 right-3 h-9 w-9 inline-flex items-center justify-center rounded-md text-ink-mute hover:bg-soft"
            >
              <HiOutlineX />
            </button>
            <div className="h-eyebrow">Quick Help</div>
            <h3 className="h-title text-2xl">Need a fast fix?</h3>
            <p className="mt-2 text-ink-soft text-sm">
              Tell us what you need. A Homzcare specialist calls you back in 30 minutes.
            </p>
            <form
              action="/api/leads"
              method="post"
              className="mt-4 space-y-3"
              onSubmit={(e) => {
                const form = e.currentTarget;
                setTimeout(() => {
                  form.reset();
                  close();
                }, 100);
              }}
            >
              <input type="hidden" name="source" value="exit-intent" />
              <div>
                <label htmlFor="exit-name">Name</label>
                <input id="exit-name" name="name" required autoComplete="name" />
              </div>
              <div>
                <label htmlFor="exit-phone">Phone</label>
                <input id="exit-phone" name="phone" type="tel" required autoComplete="tel" />
              </div>
              <div>
                <label htmlFor="exit-message">What do you need?</label>
                <textarea id="exit-message" name="message" rows={3} required />
              </div>
              <button type="submit" className="btn btn-primary w-full">
                Request a Callback
              </button>
              <p className="text-[12px] text-ink-mute text-center">
                Or call <a href={`tel:${siteConfig.phone.primary}`} className="text-navy font-semibold">{siteConfig.phone.primaryDisplay}</a> ({siteConfig.contactPerson})
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
