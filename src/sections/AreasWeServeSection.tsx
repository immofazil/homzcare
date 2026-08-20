"use client";

import React, { useState } from "react";
import Link from "next/link";
import { areas } from "@/lib/data";
import { HiOutlineMapPin, HiOutlineArrowRight, HiOutlineChevronDown } from "react-icons/hi2";

export interface AreasWeServeSectionProps {
  className?: string;
}

export function AreasWeServeSection({ className = "" }: AreasWeServeSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Initial display limit if list grows, or show all top areas
  const displayAreas = isExpanded ? areas : areas.slice(0, 10);

  return (
    <section
      className={`relative section bg-white overflow-hidden ${className}`}
      aria-labelledby="areas-we-serve-heading"
    >
      {/* Background Subtle Coverage Contour Lines (5-8% Opacity) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        aria-hidden="true"
      >
        <svg
          className="w-full h-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 600"
          fill="none"
          stroke="#1B3A6B"
          strokeWidth="1.2"
        >
          <path d="M-100 150 C 200 120, 400 250, 700 180 C 1000 110, 1100 220, 1300 190" />
          <path d="M-100 280 C 250 240, 500 380, 800 290 C 1050 200, 1150 320, 1300 300" />
          <path d="M-100 410 C 180 360, 450 490, 750 420 C 1000 350, 1120 440, 1300 420" />
          <circle cx="350" cy="220" r="180" strokeDasharray="6 8" />
          <circle cx="850" cy="320" r="220" strokeDasharray="6 8" />
          <circle cx="600" cy="260" r="120" strokeDasharray="4 6" />
        </svg>
      </div>

      <div className="relative container-x">
        {/* Header Content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div className="max-w-2xl text-center md:text-left">
            <h1 className="reveal h-eyebrow mb-2">AREAS WE SERVE</h1>
            <h2
              id="areas-we-serve-heading"
              className="reveal delay-100 h-title"
            >
              Across all major Dubai communities
            </h2>
            <p className="reveal delay-200 text-sm sm:text-base text-ink-soft mt-3 leading-relaxed">
              We work in apartments, villas, townhouses, and offices across Dubai. Same-day service
              in every listed community.
            </p>
          </div>

          <div className="hidden md:flex items-center shrink-0">
            <Link
              href="/areas-we-serve"
              className="reveal delay-150 inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-green transition-colors"
            >
              <span>View all areas</span>
              <HiOutlineArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Uniform 5-Column Grid on Desktop, 3 on Tablet, 2 on Mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {displayAreas.map((area, idx) => (
            <div
              key={area.slug}
              title={area.name}
              className={`reveal delay-${((idx % 5) + 1) * 75} group relative flex items-center gap-3 px-3.5 sm:px-4 py-3 h-[68px] rounded-xl bg-white border border-line/80 shadow-2xs hover:shadow-md hover:border-green/40 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden cursor-default`}
            >
              {/* Animated Bottom Green Accent Underline on Hover */}
              <span
                className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-green transition-all duration-300 group-hover:w-full"
                aria-hidden="true"
              />

              {/* Minimalist Location Pin Icon */}
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-navy group-hover:bg-green/10 group-hover:text-green transition-colors duration-200"
                aria-hidden="true"
              >
                <HiOutlineMapPin className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              </div>

              {/* Area Name with Clean 2-Line Clamp & Balanced Line Height */}
              <span className="text-[13px] sm:text-[14px] font-bold text-navy group-hover:text-navy leading-snug line-clamp-2 text-left">
                {area.name}
              </span>
            </div>
          ))}
        </div>

        {/* Collapsible Expansion if More Areas Exist */}
        {areas.length > 10 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-soft text-navy hover:bg-navy hover:text-white text-xs font-extrabold uppercase tracking-wider transition-all duration-200 shadow-2xs"
            >
              <span>{isExpanded ? "Show fewer communities" : `Show all ${areas.length} communities`}</span>
              <HiOutlineChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  isExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}

        {/* Mobile View All Link */}
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/areas-we-serve"
            className="inline-flex items-center gap-1 text-sm font-bold text-navy hover:text-green"
          >
            <span>View all areas</span>
            <HiOutlineArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AreasWeServeSection;
