"use client";

import React from "react";
import Image from "next/image";
import { HiStar } from "react-icons/hi2";

function GoogleGIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function PartialStarIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <clipPath id="why-star-49-clip">
          <rect x="0" y="0" width="18.2" height="24" />
        </clipPath>
      </defs>
      <path
        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
        className="fill-white/30"
      />
      <path
        clipPath="url(#why-star-49-clip)"
        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
        className="fill-emerald-400"
      />
    </svg>
  );
}

export interface ComparisonItem {
  id: number;
  topic: string;
  usual: string;
  homzcare: string;
  proof: string;
}

export const comparisons: ComparisonItem[] = [
  {
    id: 1,
    topic: "Arrival",
    usual: "Sometime between 9 and 5.",
    homzcare: "A set arrival window and a WhatsApp update before our van pulls up.",
    proof: "Live updates",
  },
  {
    id: 2,
    topic: "Price",
    usual: "We will tell you once we open it up.",
    homzcare: "An itemized written quote approved by you before any work begins.",
    proof: "Fixed upfront",
  },
  {
    id: 3,
    topic: "Who shows up",
    usual: "Whoever is free that day.",
    homzcare: "DEWA and SIRA licensed technicians who protect your floors and furniture first.",
    proof: "Licensed crew",
  },
  {
    id: 4,
    topic: "After the job",
    usual: "Call us if it happens again.",
    homzcare: "A 14-day workmanship warranty, with free return visits if anything needs adjusting.",
    proof: "14-day warranty",
  },
  {
    id: 5,
    topic: "Emergencies",
    usual: "Earliest slot is tomorrow morning.",
    homzcare: "A senior technician dispatched in 30 to 45 minutes, day or night.",
    proof: "24/7 dispatch",
  },
];

export function WhyHomzCare({ className = "" }: { className?: string }) {
  return (
    <section
      className={`overflow-x-clip ${className}`}
      aria-labelledby="why-homzcare-heading"
    >
      {/* Upper White Poster Zone */}
      <div className="bg-white pt-10 sm:pt-14 md:pt-16 pb-10 sm:pb-12">
        <div className="container-x max-w-5xl">
          {/* Giant Selectable WHY US? Text + Selectable Ghost Echo Rows + Flanking Copy & Photo */}
          <div className="relative pb-2 sm:pb-6">
            <h2
              id="why-homzcare-heading"
              className="reveal relative z-20 text-center text-[clamp(3.3rem,11.8vw,8.4rem)] font-black uppercase tracking-[-0.045em] leading-[0.84] text-[#10254D]"
            >
              Why Us?
            </h2>

            {/* Selectable Decorative Echo Rows */}
            <div
              aria-hidden="true"
              className="reveal delay-100 hidden sm:flex flex-col items-center -mt-1 md:-mt-2 relative z-10"
            >
              <span className="text-[clamp(3.3rem,11.8vw,8.4rem)] font-black uppercase tracking-[-0.045em] leading-[0.86] text-[#10254D]/[0.08]">
                Why Us?
              </span>
              <span className="text-[clamp(3.3rem,11.8vw,8.4rem)] font-black uppercase tracking-[-0.045em] leading-[0.86] text-[#10254D]/[0.04]">
                Why Us?
              </span>
            </div>

            {/* Left Flanking Statement */}
            <div className="reveal-left delay-150 mt-6 sm:mt-0 sm:absolute sm:left-0 sm:top-[36%] z-20 max-w-[215px]">
              <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.03em] leading-[1.35] text-[#10254D]">
                We combine
                <br />
                precision, care,
                <br />
                and results
              </p>
            </div>

            {/* Right Overlapping Photo Tile + Caption */}
            <div className="reveal-right delay-150 mt-6 sm:mt-0 sm:absolute sm:-right-4 md:-right-10 lg:-right-16 sm:top-[16%] z-20 flex flex-row sm:flex-col items-center sm:items-end gap-4 sm:gap-2.5">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-2xl overflow-hidden shadow-[0_18px_40px_-18px_rgba(16,37,77,0.42)] bg-white shrink-0 transition-transform duration-300 hover:-translate-y-1">
                <Image
                  src="/why/poster-inspect.jpg"
                  alt="Site engineer inspecting a modern villa exterior"
                  fill
                  sizes="240px"
                  className="object-cover object-right"
                />
              </div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.03em] leading-[1.3] text-[#10254D] sm:text-right max-w-[165px]">
                Fixed quote
                <br />
                before work
                <br />
                begins
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Thin Pale Blue Transition Strip */}
      <div className="h-3.5 sm:h-4 bg-[#E6EFFA]" aria-hidden="true" />

      {/* Lower Soft Ice-Blue Poster Grid Band */}
      <div className="relative bg-[#C2DCF5] pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-14 md:pb-16">
        <div className="container-x max-w-5xl relative">
          {/* 3 x 2 Asymmetric Poster Grid (with Seam-Bridging Photo at Top-Left) */}
          <div className="relative max-w-[820px] mx-auto">
            {/* Seam-Bridging Photo Tile (Overlapping White Zone, Strip, and ONLY the empty corner of Card 1) */}
            <div className="reveal-scale hidden md:block absolute -top-[194px] -left-[162px] lg:-top-[238px] lg:-left-[210px] z-30 w-52 h-52 lg:w-64 lg:h-64 rounded-2xl overflow-hidden shadow-[0_20px_44px_-18px_rgba(16,37,77,0.45)] bg-white transition-transform duration-300 hover:-translate-y-1">
              <Image
                src="/why/poster-plan.jpg"
                alt="Villa floor plan, keys, level, and hard hat prepared before maintenance work"
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {/* Slot 1: Navy */}
              <article className="reveal delay-75 rounded-2xl pt-8 sm:pt-9 pb-6 sm:pb-7 px-6 sm:px-7 min-h-[215px] sm:min-h-[236px] flex flex-col justify-start bg-[#10254D] text-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(16,37,77,0.45)]">
                <h3 className="font-bitter text-[21px] sm:text-[22px] font-bold tracking-tight leading-[1.22] text-white text-balance md:min-h-[54px]">
                  On-time arrival and live alerts
                </h3>
                <p className="mt-4 font-raleway text-[14.5px] leading-[1.6] text-white/85 font-normal">
                  A set arrival window and a WhatsApp update before our van pulls up.
                </p>
              </article>

              {/* Slot 2: White */}
              <article className="reveal delay-150 rounded-2xl pt-8 sm:pt-9 pb-6 sm:pb-7 px-6 sm:px-7 min-h-[215px] sm:min-h-[236px] flex flex-col justify-start bg-white border border-[#10254D]/10 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(16,37,77,0.22)]">
                <h3 className="font-bitter text-[21px] sm:text-[22px] font-bold tracking-tight leading-[1.22] text-[#10254D] text-balance md:min-h-[54px]">
                  Fixed written quote
                </h3>
                <p className="mt-4 font-raleway text-[14.5px] leading-[1.6] text-[#334155] font-normal">
                  Itemized labor and parts price approved by you before any work begins.
                </p>
              </article>

              {/* Slot 3: Navy */}
              <article className="reveal delay-200 rounded-2xl pt-8 sm:pt-9 pb-6 sm:pb-7 px-6 sm:px-7 min-h-[215px] sm:min-h-[236px] flex flex-col justify-start bg-[#10254D] text-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(16,37,77,0.45)]">
                <h3 className="font-bitter text-[21px] sm:text-[22px] font-bold tracking-tight leading-[1.22] text-white text-balance md:min-h-[54px]">
                  Licensed villa technicians
                </h3>
                <p className="mt-4 font-raleway text-[14.5px] leading-[1.6] text-white/85 font-normal">
                  DEWA and SIRA certified crew who protect your floors first.
                </p>
              </article>

              {/* Slot 4: White */}
              <article className="reveal delay-150 rounded-2xl pt-8 sm:pt-9 pb-6 sm:pb-7 px-6 sm:px-7 min-h-[215px] sm:min-h-[236px] flex flex-col justify-start bg-white border border-[#10254D]/10 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(16,37,77,0.22)]">
                <h3 className="font-bitter text-[21px] sm:text-[22px] font-bold tracking-tight leading-[1.22] text-[#10254D] text-balance md:min-h-[54px]">
                  14-day workmanship warranty
                </h3>
                <p className="mt-4 font-raleway text-[14.5px] leading-[1.6] text-[#334155] font-normal">
                  Free return visits if anything needs adjusting.
                </p>
              </article>

              {/* Slot 5: Navy Google Reviews */}
              <article className="reveal delay-250 rounded-2xl p-6 sm:p-7 min-h-[215px] sm:min-h-[236px] flex flex-col justify-between bg-[#10254D] text-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(16,37,77,0.45)]">
                <div className="inline-flex items-center gap-2 self-start">
                  <GoogleGIcon className="h-4 w-4 shrink-0" />
                  <span className="font-raleway text-[11px] font-bold uppercase tracking-[0.08em] text-white/90">
                    Google Reviews
                  </span>
                </div>

                <div className="my-auto py-3">
                  <div className="flex items-baseline gap-2">
                    <p className="font-bitter text-[48px] sm:text-[54px] font-bold tracking-tight text-white tabular-nums leading-none">
                      4.9
                    </p>
                    <span className="font-raleway text-[11px] font-normal uppercase tracking-[0.08em] text-white/80">
                      out of 5
                    </span>
                  </div>
                  <div
                    className="mt-2.5 flex items-center gap-1"
                    role="img"
                    aria-label="4.9 out of 5 stars on Google"
                  >
                    {[0, 1, 2, 3].map((i) => (
                      <HiStar key={i} className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                    ))}
                    <PartialStarIcon className="h-5 w-5" />
                  </div>
                </div>

                <p className="font-raleway text-[14.5px] leading-[1.5] text-white/85 font-normal">
                  From 120+ verified villa reviews
                </p>
              </article>

              {/* Slot 6: White */}
              <article className="reveal delay-300 rounded-2xl pt-8 sm:pt-9 pb-6 sm:pb-7 px-6 sm:px-7 min-h-[215px] sm:min-h-[236px] flex flex-col justify-start bg-white border border-[#10254D]/10 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(16,37,77,0.22)]">
                <h3 className="font-bitter text-[21px] sm:text-[22px] font-bold tracking-tight leading-[1.22] text-[#10254D] text-balance md:min-h-[54px]">
                  24/7 emergency dispatch
                </h3>
                <p className="mt-4 font-raleway text-[14.5px] leading-[1.6] text-[#334155] font-normal">
                  Senior technician dispatched in 30 to 45 minutes.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyHomzCare;
