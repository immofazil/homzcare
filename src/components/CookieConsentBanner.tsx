"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HiArrowLeft, HiChevronDown } from "react-icons/hi2";
import {
  CONSENT_OPEN_EVENT,
  getCookieConsent,
  openCookiePreferences,
  setCookieConsent,
} from "@/lib/cookie-consent";

type PrefKey = "performance" | "preferences" | "marketing";

const OPTIONAL_CATEGORIES: { key: PrefKey; label: string; description: string }[] = [
  {
    key: "performance",
    label: "Performance Cookies",
    description:
      "These cookies help us understand how visitors move around the site, which pages are most useful, and where errors occur so we can improve speed and reliability.",
  },
  {
    key: "preferences",
    label: "Preference Cookies",
    description:
      "These cookies remember convenience choices you make on the site, such as recent searches or form selections, so your next visit feels faster.",
  },
  {
    key: "marketing",
    label: "Marketing and Personalization",
    description:
      "These cookies help measure campaign effectiveness and keep any outreach relevant to the villa services you actually view. They are off unless you turn them on.",
  },
];

export function CookieConsentBanner() {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  const [prefs, setPrefs] = useState({
    performance: false,
    preferences: false,
    marketing: false,
  });

  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      setBannerVisible(true);
    } else {
      setPrefs({
        performance: existing.performance,
        preferences: existing.preferences,
        marketing: existing.marketing,
      });
    }

    const handleOpenModal = () => {
      const latest = getCookieConsent();
      if (latest) {
        setPrefs({
          performance: latest.performance,
          preferences: latest.preferences,
          marketing: latest.marketing,
        });
      }
      setModalOpen(true);
    };

    window.addEventListener(CONSENT_OPEN_EVENT, handleOpenModal);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, handleOpenModal);
  }, []);

  const handleAcceptAll = () => {
    setCookieConsent("all");
    setPrefs({ performance: true, preferences: true, marketing: true });
    setBannerVisible(false);
    setModalOpen(false);
  };

  const handleOnlyEssential = () => {
    setCookieConsent("essential");
    setPrefs({ performance: false, preferences: false, marketing: false });
    setBannerVisible(false);
    setModalOpen(false);
  };

  const handleConfirmChoices = () => {
    setCookieConsent(prefs);
    setBannerVisible(false);
    setModalOpen(false);
  };

  const toggleExpanded = (key: string) => {
    setExpandedKey((prev) => (prev === key ? null : key));
  };

  return (
    <>
      {bannerVisible && !modalOpen && (
        <div
          role="dialog"
          aria-label="Cookie settings"
          aria-live="polite"
          className="fixed bottom-0 inset-x-0 z-50 border-t border-[#CBD5E1] bg-white shadow-[0_-12px_36px_-18px_rgba(16,37,77,0.22)]"
        >
          <div className="container-x py-5 sm:py-6 flex flex-col items-center text-center gap-4">
            <div className="max-w-2xl">
              <p className="text-[16px] font-bold text-[#10254D] leading-snug">
                Cookie settings
              </p>
              <p className="mt-1.5 text-[14px] sm:text-[14.5px] text-[#334155] leading-relaxed">
                Essential cookies keep this website working properly and remember your privacy choice.
                You can accept all cookies, stay on essential cookies only, or configure optional categories such as
                performance, preferences, and marketing. Learn more in our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[#10254D] underline underline-offset-2 hover:text-[#1F7A35] transition-colors"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <div className="grid grid-cols-2 w-full sm:w-auto sm:flex sm:flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[44px] px-6 rounded-[8px] text-[13.5px] font-semibold text-white bg-[#10254D] hover:bg-[#1B3A6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-2 transition-colors cursor-pointer"
              >
                Accept all
              </button>
              <button
                type="button"
                onClick={handleOnlyEssential}
                className="min-h-[44px] px-6 rounded-[8px] text-[13.5px] font-semibold text-white bg-[#10254D] hover:bg-[#1B3A6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-2 transition-colors cursor-pointer"
              >
                Only essential
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="col-span-2 min-h-[44px] px-6 rounded-[8px] text-[13.5px] font-semibold text-[#10254D] bg-[#C2DCF5] hover:bg-[#ADCFF0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-2 transition-colors cursor-pointer"
              >
                Configure
              </button>
            </div>
          </div>
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#09172E]/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-center-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-[680px] max-h-[88vh] overflow-y-auto bg-white rounded-[12px] shadow-[0_24px_64px_-16px_rgba(9,23,46,0.35)] p-6 sm:p-8 md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close privacy preference center"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#10254D] hover:bg-[#F1F5F9] transition-colors cursor-pointer -ml-2 mb-4"
            >
              <HiArrowLeft className="h-5 w-5" />
            </button>

            <h2
              id="privacy-center-title"
              className="text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#10254D] leading-tight"
            >
              Privacy Preference Center
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
              When you visit any website, it may store or retrieve information on your browser,
              usually in the form of cookies. This information helps keep the site working as you
              expect and remember your choices. Because we respect your privacy, you can choose
              which optional categories to allow. Click any category below to read more.
            </p>
            <div className="mt-4">
              <Link
                href="/privacy-policy"
                onClick={() => setModalOpen(false)}
                className="text-[14px] font-semibold text-[#10254D] underline underline-offset-4 hover:text-[#1F7A35] transition-colors"
              >
                More information
              </Link>
            </div>

            <h3 className="mt-8 mb-4 text-[19px] sm:text-[21px] font-bold text-[#10254D]">
              Manage Consent Preferences
            </h3>

            <div className="space-y-2.5">
              {/* Strictly Necessary Cookies */}
              <div className="rounded-[8px] bg-[#F4F7FC] border border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => toggleExpanded("essential")}
                  className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-[14.5px] font-semibold text-[#10254D]">
                    Strictly Necessary Cookies
                  </span>
                  <span className="flex items-center gap-3 shrink-0">
                    <span className="text-[13px] font-semibold text-[#10254D]">
                      Always Active
                    </span>
                    <HiChevronDown
                      className={`h-4 w-4 text-[#10254D] transition-transform duration-200 ${
                        expandedKey === "essential" ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
                {expandedKey === "essential" && (
                  <p className="px-4 pb-4 text-[13.5px] text-[#475569] leading-relaxed">
                    Essential cookies keep this site working properly and remember your privacy
                    choice. They cannot be turned off.
                  </p>
                )}
              </div>

              {/* Optional Toggleable Categories */}
              {OPTIONAL_CATEGORIES.map((cat) => {
                const isOn = prefs[cat.key];
                const isOpen = expandedKey === cat.key;
                return (
                  <div
                    key={cat.key}
                    className="rounded-[8px] bg-[#F4F7FC] border border-[#E2E8F0]"
                  >
                    <div className="min-h-[52px] px-4 py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={isOn}
                          aria-label={cat.label}
                          onClick={() =>
                            setPrefs((prev) => ({ ...prev, [cat.key]: !prev[cat.key] }))
                          }
                          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                            isOn
                              ? "bg-[#10254D] border-[#10254D]"
                              : "bg-[#CBD5E1] border-[#94A3B8]"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                              isOn ? "translate-x-5" : "translate-x-0.5"
                            }`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleExpanded(cat.key)}
                          className="text-left text-[14.5px] font-semibold text-[#10254D] cursor-pointer"
                        >
                          {cat.label}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleExpanded(cat.key)}
                        aria-label={`Toggle details for ${cat.label}`}
                        className="p-1 text-[#10254D] cursor-pointer shrink-0"
                      >
                        <HiChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {isOpen && (
                      <p className="px-4 pb-4 text-[13.5px] text-[#475569] leading-relaxed">
                        {cat.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={handleConfirmChoices}
                className="min-h-[44px] px-6 rounded-[8px] text-[13.5px] font-semibold text-white bg-[#10254D] hover:bg-[#1B3A6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-2 transition-colors cursor-pointer"
              >
                Confirm My Choices
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function CookiePreferencesButton({
  className = "",
  label = "Cookies",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className={className || "hover:text-green transition-colors cursor-pointer"}
    >
      {label}
    </button>
  );
}
