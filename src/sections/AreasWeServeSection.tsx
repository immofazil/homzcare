"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { areas, type Area } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";
import { HiOutlineArrowRight, HiOutlineMapPin } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

export interface AreasWeServeSectionProps {
  className?: string;
}

export function AreasWeServeSection({ className = "" }: AreasWeServeSectionProps) {
  const [activeSlug, setActiveSlug] = useState<string>("palm-jumeirah");

  const activeArea: Area =
    areas.find((a) => a.slug === activeSlug) || areas[0];

  return (
    <section
      className={`section bg-white overflow-hidden ${className}`}
      aria-labelledby="areas-we-serve-heading"
    >
      <div className="container-x">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <h1 className="reveal h-eyebrow mb-2 font-heading">
            AREAS WE SERVE
          </h1>
          <h2
            id="areas-we-serve-heading"
            className="reveal delay-100 text-3xl sm:text-4xl md:text-5xl font-bold text-navy tracking-tight font-heading"
          >
            Dedicated Technical Care Across Dubai
          </h2>
          <p className="reveal delay-200 text-base sm:text-lg text-ink-soft mt-4 leading-relaxed font-sans">
            From beachfront villas and skyline penthouses to commercial towers and family
            communities, our certified engineers provide comprehensive smart home automation,
            CCTV security, climate management, and property maintenance across the emirate.
          </p>
        </div>

        {/* 2-Column Editorial Layout: Directory List (Left) + Cinematic Frame (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* LEFT: Typography-Driven Directory List (Zero Boxes, Top 4 Featured) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="divide-y divide-line/60">
              {areas.slice(0, 4).map((area, idx) => {
                const isActive = area.slug === activeArea.slug;
                const indexFormatted = String(idx + 1).padStart(2, "0");

                return (
                  <div
                    key={area.slug}
                    onMouseEnter={() => setActiveSlug(area.slug)}
                    onClick={() => setActiveSlug(area.slug)}
                    className={`group py-4 sm:py-5 transition-all duration-200 cursor-pointer ${
                      isActive ? "opacity-100" : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 sm:gap-6 flex-1 min-w-0">
                        {/* Numeric Index */}
                        <span
                          className={`text-sm sm:text-base font-bold font-heading pt-0.5 transition-colors duration-200 ${
                            isActive ? "text-green" : "text-ink-mute group-hover:text-navy"
                          }`}
                        >
                          {indexFormatted}
                        </span>

                        {/* Community Name & Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3">
                            <h3
                              className={`text-lg sm:text-xl md:text-2xl font-bold font-heading tracking-tight transition-colors duration-200 ${
                                isActive ? "text-navy" : "text-navy/80 group-hover:text-navy"
                              }`}
                            >
                              {area.name}
                            </h3>

                            {/* Subtle Active Indicator Dot */}
                            {isActive && (
                              <span className="hidden sm:inline-block h-2 w-2 rounded-full bg-green animate-pulse" />
                            )}
                          </div>

                          {/* Location / Property Note */}
                          <div className="text-xs sm:text-sm text-ink-mute mt-1 flex items-center gap-2">
                            <span>Near {area.landmark}</span>
                            <span className="text-line">•</span>
                            <span className="truncate">{area.propertyTag}</span>
                          </div>

                          {/* Expanded Details When Active */}
                          {isActive && (
                            <div className="mt-3 pt-2 text-sm text-ink-soft leading-relaxed transition-all duration-300">
                              <p>{area.description}</p>

                              {/* Mobile inline preview & CTA (Visible only on smaller screens) */}
                              <div className="mt-4 flex sm:hidden flex-col gap-2">
                                <a
                                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                                    `Hello Homzcare, I need smart home/maintenance service in ${area.name}.`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 text-xs font-bold text-green hover:underline"
                                >
                                  <FaWhatsapp className="h-4 w-4" />
                                  <span>Book technician in {area.name}</span>
                                </a>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Clean Arrow Indicator */}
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

            {/* Seamless Redirect After 4th Item to the Full Areas Page */}
            <div className="pt-6 sm:pt-7">
              <Link
                href="/areas-we-serve"
                className="group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-soft/80 hover:bg-navy text-navy hover:text-white transition-all duration-300 border border-line/70 hover:border-navy shadow-2xs hover:shadow-lg"
              >
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy group-hover:bg-green group-hover:text-white transition-colors duration-300 shadow-2xs shrink-0">
                    <HiOutlineMapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-base sm:text-lg font-bold font-heading tracking-tight">
                      Explore All {areas.length} Dubai Communities
                    </div>
                    <p className="text-xs sm:text-sm text-ink-soft group-hover:text-white/80 transition-colors duration-300 mt-0.5">
                      View full coverage including Business Bay, JBR, JLT, Al Barsha, Deira & Bur Dubai
                    </p>
                  </div>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy/5 group-hover:bg-white/20 text-navy group-hover:text-white transition-all duration-300 shrink-0 group-hover:translate-x-1 ml-2">
                  <HiOutlineArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT: Large Cinematic Image Showcase (Desktop Sticky) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-navy transition-all duration-500">
              {/* Background Photography */}
              {activeArea.image && (
                <Image
                  key={activeArea.slug}
                  src={activeArea.image}
                  alt={activeArea.name}
                  fill
                  sizes="(max-width: 1200px) 50vw, 600px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
              )}

              {/* Gradient Overlay for High Contrast Legibility */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/40 to-transparent"
                aria-hidden="true"
              />

              {/* Top Community Landmark Pin */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-medium border border-white/15">
                  <HiOutlineMapPin className="h-4 w-4 text-green" />
                  <span>Near {activeArea.landmark}</span>
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-heading">
                  Dubai, UAE
                </span>
              </div>

              {/* Bottom Content Frame */}
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 mb-1 font-heading">
                  {activeArea.propertyTag || "Premier Community"}
                </div>

                <h3 className="text-3xl font-bold tracking-tight text-white font-heading mb-2">
                  {activeArea.name}
                </h3>

                <p className="text-sm text-white/90 leading-relaxed max-w-md mb-6 font-sans">
                  {activeArea.description}
                </p>

                {/* Direct Luxury Action Buttons */}
                <div className="flex items-center gap-3">
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                      `Hello Homzcare, I need smart home/maintenance service in ${activeArea.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary !py-2.5 !px-5 text-sm font-bold shadow-md"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    <span>Inquire for {activeArea.name}</span>
                  </a>

                  <Link
                    href="/areas-we-serve"
                    className="btn bg-white/15 backdrop-blur-md text-white border border-white/25 hover:bg-white hover:text-navy !py-2.5 !px-4 text-sm font-semibold"
                  >
                    <span>View Guide</span>
                    <HiOutlineArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Unboxed Editorial Note */}
        <div className="mt-14 pt-8 border-t border-line/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-sm text-ink-soft font-sans">
            Need maintenance in a community not listed above? We cover all freehold developments and
            mainland areas across Dubai.
          </p>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/areas-we-serve"
              className="text-sm font-bold text-navy hover:text-green inline-flex items-center gap-1.5 font-sans"
            >
              <span>Explore full directory</span>
              <HiOutlineArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AreasWeServeSection;
