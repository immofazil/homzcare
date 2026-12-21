import React from "react";
import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi2";

export interface ComparisonRow {
  topic: string;
  usual: string;
  homzcare: string;
}

export const comparisons: ComparisonRow[] = [
  {
    topic: "Arrival",
    usual: "\u201CSometime between 9 and 5.\u201D",
    homzcare: "A set arrival window and a WhatsApp update before our van pulls up.",
  },
  {
    topic: "Price",
    usual: "\u201CWe will tell you once we open it up.\u201D",
    homzcare: "An itemized written quote approved by you before any work begins.",
  },
  {
    topic: "Who shows up",
    usual: "\u201CWhoever is free that day.\u201D",
    homzcare: "DEWA and SIRA licensed technicians who protect your floors and furniture first.",
  },
  {
    topic: "After the job",
    usual: "\u201CCall us if it happens again.\u201D",
    homzcare: "A 14-day workmanship warranty, with free return visits if anything needs adjusting.",
  },
  {
    topic: "Emergencies",
    usual: "\u201CEarliest slot is tomorrow morning.\u201D",
    homzcare: "A senior technician dispatched in 30 to 45 minutes, day or night.",
  },
];

export function WhyHomzCare({ className = "" }: { className?: string }) {
  const lastIdx = comparisons.length - 1;

  return (
    <section
      className={`py-10 sm:py-12 md:py-14 bg-[#EEF3F9] ${className}`}
      aria-labelledby="why-homzcare-heading"
    >
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div className="max-w-xl">
            <h2
              id="why-homzcare-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy tracking-tight leading-[1.12]"
            >
              Why Homeowners Choose Homzcare
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ink-soft leading-relaxed">
              Most villa owners in Dubai have heard these lines before. Here is what we do instead.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-green transition-colors"
          >
            <span>Get a free written quote</span>
            <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Full-width comparison aligned flush with header and CTA */}
        <div>
          {/* Desktop column headers on the exact same vertical baseline */}
          <div className="hidden md:grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div className="pt-7 pb-3 pr-8 text-sm font-bold text-ink-mute">
              The usual call-out
            </div>
            <div className="bg-white rounded-t-2xl px-8 lg:px-10 pt-7 pb-3 text-sm font-bold text-green shadow-[0_-4px_24px_-16px_rgba(27,58,107,0.12)]">
              With Homzcare
            </div>
          </div>

          {/* Comparison rows */}
          <ul className="list-none p-0 m-0 space-y-4 md:space-y-0">
            {comparisons.map((row, idx) => (
              <li
                key={row.topic}
                className="grid grid-cols-1 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-stretch"
              >
                <div className="pb-2 md:py-4.5 md:pr-8 flex flex-col justify-center">
                  <h3 className="text-base sm:text-lg font-bold text-navy tracking-tight">
                    {row.topic}
                  </h3>
                  <p className="mt-1 text-sm sm:text-[15px] italic text-ink-mute leading-relaxed">
                    {row.usual}
                  </p>
                </div>
                <div
                  className={`bg-white rounded-xl md:rounded-none px-5 py-4 md:px-8 lg:px-10 md:py-4.5 flex items-center shadow-[0_12px_28px_-20px_rgba(27,58,107,0.16)] md:shadow-none ${
                    idx === lastIdx
                      ? "md:rounded-b-2xl md:pb-7 md:shadow-[0_16px_32px_-20px_rgba(27,58,107,0.16)]"
                      : ""
                  }`}
                >
                  <p className="text-[15px] sm:text-base font-semibold text-navy leading-relaxed">
                    {row.homzcare}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default WhyHomzCare;
