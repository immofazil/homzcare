"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  HiOutlineClock,
  HiOutlineShieldCheck,
  HiOutlineReceiptPercent,
  HiOutlineCheckBadge,
  HiOutlinePhoneArrowUpRight,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

export interface PromisePoint {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  icon: React.ReactNode;
  highlights: string[];
}

export const promisePoints: PromisePoint[] = [
  {
    id: 1,
    title: "Reliability & On-Time Arrival",
    subtitle: "Punctual scheduling, real-time updates & 1st-visit resolution",
    description:
      "We respect your time and keep property maintenance frictionless by arriving when we say we will. You get clear scheduling windows and live technician dispatch updates so you are never left waiting. Our teams arrive fully equipped with tools and parts to resolve jobs on the first visit.",
    image: "/why/reliability.jpg",
    alt: "Reliable technician arriving on time in Dubai",
    icon: <HiOutlineClock className="h-5 w-5" />,
    highlights: [
      "Confirmed arrival window in writing before dispatch",
      "Fully stocked mobile service vehicles ready on arrival",
      "Direct technician communication & arrival alerts",
    ],
  },
  {
    id: 2,
    title: "Certified Engineering Standards",
    subtitle: "Skilled specialists, clean finishes, zero temporary shortcuts",
    description:
      "Every project is executed by certified technical engineers who adhere to strict safety, municipal, and manufacturer standards. We focus on architectural-grade finishing and long-lasting durability, never quick cosmetic fixes. From intricate smart automation to high-voltage rewiring, we handle details that protect your property.",
    image: "/why/quality.jpg",
    alt: "Skilled technician delivering quality smart home results",
    icon: <HiOutlineShieldCheck className="h-5 w-5" />,
    highlights: [
      "Certified DEWA, SIRA & HVAC specialized engineers",
      "Strict surface masking & clean-up protocols",
      "Manufacturer-backed parts & warranty protection",
    ],
  },
  {
    id: 3,
    title: "Transparent Written Pricing",
    subtitle: "Fixed-rate quotes upfront with zero hidden surcharges",
    description:
      "We believe pricing must be transparent and predictable. Before any physical work begins, we inspect your property and provide an itemized written quotation with no hidden fees or unexpected call-out penalties. If scope adjustments are ever required, we consult and get your sign-off first.",
    image: "/why/pricing.jpg",
    alt: "Transparent written estimates and pricing with no hidden fees",
    icon: <HiOutlineReceiptPercent className="h-5 w-5" />,
    highlights: [
      "Fixed written quotes with zero hidden fees",
      "Itemized parts and labor breakdown",
      "No work initiated without prior client approval",
    ],
  },
  {
    id: 4,
    title: "100% Satisfaction Guarantee",
    subtitle: "Full accountability until the result meets the highest standard",
    description:
      "We stand behind every installation and repair with complete accountability. If any aspect of our service does not meet your expectations, our senior supervisors return promptly to adjust and perfect it at no additional cost. Your peace of mind and long-term trust are our primary metric.",
    image: "/why/satisfaction.jpg",
    alt: "100% satisfaction guaranteed for home maintenance in Dubai",
    icon: <HiOutlineCheckBadge className="h-5 w-5" />,
    highlights: [
      "Workmanship warranty on all completed installations",
      "Direct escalation line to senior technical management",
      "Re-visit resolution at zero charge if not 100% satisfied",
    ],
  },
  {
    id: 5,
    title: "24/7 Priority Emergency Support",
    subtitle: "Rapid-response dispatch for electrical, AC & plumbing crises",
    description:
      "Critical property breakdowns rarely happen during business hours. Whether you face a sudden midnight AC failure in peak summer, an urgent plumbing burst, or a power outage, our rapid emergency teams are on standby 24 hours a day, 7 days a week across all Dubai districts.",
    image: "/why/emergency.jpg",
    alt: "24/7 emergency technical dispatch support across Dubai",
    icon: <HiOutlinePhoneArrowUpRight className="h-5 w-5" />,
    highlights: [
      "Dedicated 24/7 night & weekend emergency hotline",
      "Priority dispatch for critical AC, electrical & leaks",
      "Coverage across all mainland and freehold communities",
    ],
  },
];

export function WhyHomzCare({ className = "" }: { className?: string }) {
  const [activeId, setActiveId] = useState<number>(1);

  const activePoint =
    promisePoints.find((p) => p.id === activeId) || promisePoints[0];

  return (
    <section
      className={`section bg-white overflow-hidden border-b border-line/60 ${className}`}
      aria-labelledby="why-homzcare-heading"
    >
      <div className="container-x">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <h1 className="reveal h-eyebrow font-heading mb-2">WHY HOMZCARE</h1>
          <h2
            id="why-homzcare-heading"
            className="reveal delay-100 text-3xl sm:text-4xl md:text-5xl font-bold text-navy tracking-tight font-heading"
          >
            5 Uncompromising Commitments to Dubai Homes
          </h2>
          <p className="reveal delay-200 text-base sm:text-lg text-ink-soft mt-4 leading-relaxed font-sans">
            At Homzcare, we combine certified technical expertise with hospitality-grade service.
            Whether it’s a whole-home smart automation setup or preventative property maintenance,
            here is what you can always count on.
          </p>
        </div>

        {/* Interactive Split Showcase: Left (Tabs) + Right (Stage) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: 5 Interactive Promise Tabs (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-line/60">
            {promisePoints.map((point) => {
              const isActive = point.id === activePoint.id;
              const indexFormatted = String(point.id).padStart(2, "0");

              return (
                <div
                  key={point.id}
                  onClick={() => setActiveId(point.id)}
                  onMouseEnter={() => setActiveId(point.id)}
                  className={`group py-4 sm:py-5 transition-all duration-200 cursor-pointer ${
                    isActive ? "opacity-100" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0">
                      {/* Numeric Index */}
                      <span
                        className={`text-sm sm:text-base font-bold font-heading pt-0.5 transition-colors duration-200 ${
                          isActive ? "text-green" : "text-ink-mute group-hover:text-navy"
                        }`}
                      >
                        {indexFormatted}
                      </span>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3
                            className={`text-lg sm:text-xl font-bold font-heading tracking-tight transition-colors duration-200 ${
                              isActive ? "text-navy" : "text-navy/80 group-hover:text-navy"
                            }`}
                          >
                            {point.title}
                          </h3>
                        </div>

                        <p className="text-xs sm:text-sm text-ink-mute mt-1 font-sans line-clamp-1">
                          {point.subtitle}
                        </p>

                        {/* Mobile Inline Content (Shows only on small viewports when active) */}
                        {isActive && (
                          <div className="mt-3.5 pt-3 border-t border-line/60 text-sm text-ink-soft leading-relaxed lg:hidden font-sans">
                            <p>{point.description}</p>
                            <div className="mt-3 space-y-1.5">
                              {point.highlights.map((h, i) => (
                                <div
                                  key={i}
                                  className="flex items-start gap-2 text-xs font-semibold text-navy"
                                >
                                  <HiOutlineCheckCircle className="h-4 w-4 text-green shrink-0 mt-0.5" />
                                  <span>{h}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Arrow Indicator */}
                    <div
                      className={`pt-1 shrink-0 transition-transform duration-200 ${
                        isActive
                          ? "text-green translate-x-1"
                          : "text-ink-mute group-hover:text-navy group-hover:translate-x-1"
                      }`}
                    >
                      <HiOutlineArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Dynamic Showcase Stage (7 Cols, Desktop Sticky) */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative w-full rounded-3xl overflow-hidden bg-white border border-line/80 shadow-md transition-all duration-500">
              {/* High-Resolution Photograph with Overlay */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                <Image
                  key={activePoint.id}
                  src={activePoint.image}
                  alt={activePoint.alt}
                  fill
                  sizes="(max-width: 1200px) 50vw, 700px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-semibold border border-white/15">
                    <span className="text-green">{activePoint.icon}</span>
                    <span>Promise 0{activePoint.id}</span>
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 font-heading">
                    Homzcare Standard
                  </span>
                </div>

                {/* Bottom Title on Image */}
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-heading">
                    {activePoint.title}
                  </h3>
                </div>
              </div>

              {/* Showcase Body & Commitments */}
              <div className="p-6 sm:p-7">
                <p className="text-sm sm:text-base text-ink-soft leading-relaxed font-sans mb-5">
                  {activePoint.description}
                </p>

                {/* Key Commitments Checklist */}
                <div className="pt-4 border-t border-line/60">
                  <div className="text-xs font-bold text-navy uppercase tracking-wider font-heading mb-3">
                    Our Direct Commitments:
                  </div>
                  <div className="space-y-2">
                    {activePoint.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-navy font-semibold font-sans"
                      >
                        <HiOutlineCheckCircle className="h-4 w-4 text-green shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyHomzCare;
