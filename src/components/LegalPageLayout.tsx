import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";
import { CookiePreferencesButton } from "@/components/CookieConsentBanner";

export type LegalSection = {
  number: string;
  title: string;
  content: ReactNode;
};

interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  intro: ReactNode;
  sections: LegalSection[];
  showCookieControls?: boolean;
}

export function LegalPageLayout({
  title,
  subtitle,
  intro,
  sections,
  showCookieControls = false,
}: LegalPageLayoutProps) {
  return (
    <>
      <section className="bg-[#C2DCF5] text-[#10254D]">
        <div className="container-x py-14 sm:py-18 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-bold tracking-[-0.02em] leading-[1.12] text-[#10254D] max-w-3xl mx-auto">
            {title}
          </h1>
          <p className="mt-4 text-[18px] sm:text-[19px] text-[#1E293B] leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-x py-14 sm:py-18 md:py-22">
          <div className="max-w-[820px] mx-auto text-left">
            <div className="text-[18px] sm:text-[19px] text-[#1E293B] leading-[1.8] mb-12">
              {intro}
            </div>

            <div className="space-y-11">
              {sections.map((section) => (
                <article key={section.number}>
                  <h2 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.015em] text-[#10254D] leading-snug mb-3.5">
                    {section.number}. {section.title}
                  </h2>
                  <div className="text-[17px] sm:text-[18px] text-[#334155] leading-[1.8] space-y-3.5 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_li]:text-[#334155]">
                    {section.content}
                  </div>
                </article>
              ))}
            </div>

            {showCookieControls && (
              <div className="mt-14 pt-8 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-[18px] font-semibold text-[#10254D]">
                    Cookie preferences
                  </h2>
                  <p className="mt-0.5 text-[15px] text-[#475569]">
                    Update or withdraw your choice at any time.
                  </p>
                </div>
                <CookiePreferencesButton
                  label="Update"
                  className="min-h-[44px] px-5 rounded-[8px] text-[14px] font-semibold text-[#10254D] bg-[#C2DCF5] hover:bg-[#ADCFF0] transition-colors cursor-pointer shrink-0"
                />
              </div>
            )}

            <div className="mt-14 pt-8 border-t border-[#E2E8F0]">
              <p className="text-[16px] text-[#475569] leading-relaxed">
                Questions? Email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-semibold text-[#10254D] hover:underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>{" "}
                or call{" "}
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="font-semibold text-[#10254D] hover:underline underline-offset-4"
                >
                  {siteConfig.phone.primaryDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
