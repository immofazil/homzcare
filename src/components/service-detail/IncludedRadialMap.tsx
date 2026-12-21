"use client";

import React, { useState } from "react";
import Image from "next/image";

export interface RadialMapItem {
  iconKey: string;
  title: string;
  desc: string;
}

export interface IncludedRadialMapProps {
  accentColor: string;
  centerImage: string;
  centerLabel: string;
  items: [
    RadialMapItem,
    RadialMapItem,
    RadialMapItem,
    RadialMapItem,
    RadialMapItem,
    RadialMapItem,
    RadialMapItem,
    RadialMapItem
  ];
}

export function IncludedRadialMap({
  accentColor,
  centerImage,
  centerLabel,
  items,
}: IncludedRadialMapProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const leftItems = items.slice(0, 4);
  const rightItems = items.slice(4, 8);

  return (
    <div className="w-full relative py-4 select-none">
      {/* Desktop Radial Map (lg and up) */}
      <div className="hidden lg:block relative max-w-[1240px] mx-auto px-4">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6 xl:gap-10 relative">
          {/* Left 4 Provisions */}
          <div className="flex flex-col justify-between py-2 space-y-7 xl:space-y-9">
            {leftItems.map((item, idx) => {
              const isHovered = activeIdx === idx;
              return (
                <div
                  key={idx}
                  className="group flex items-center justify-end gap-3.5 xl:gap-4 transition-all duration-200 cursor-default"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onMouseLeave={() => setActiveIdx(null)}
                >
                  <div className="text-right">
                    <h3
                      className="text-sm xl:text-[15px] font-semibold font-plex tracking-tight transition-colors duration-200"
                      style={{ color: isHovered ? accentColor : "#0B1320" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-plex leading-relaxed mt-0.5 max-w-[260px] xl:max-w-[280px] ml-auto">
                      {item.desc}
                    </p>
                  </div>

                  {/* Typographic Index Marker */}
                  <div
                    className="w-10 h-10 border bg-white flex items-center justify-center shrink-0 font-plex text-xs font-semibold tabular-nums transition-all duration-200"
                    style={{
                      borderColor: isHovered ? accentColor : "#CBD5E1",
                      backgroundColor: isHovered ? `${accentColor}0C` : "#FFFFFF",
                      color: isHovered ? accentColor : "#1B3A6B",
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  {/* Solid Hairline Connector */}
                  <div
                    className="shrink-0 w-8 xl:w-14 border-t transition-all duration-200"
                    style={{
                      borderColor: isHovered ? accentColor : "#CBD5E1",
                    }}
                    aria-hidden="true"
                  />
                </div>
              );
            })}
          </div>

          {/* Center Product Frame */}
          <div className="relative flex flex-col items-center justify-center shrink-0 w-[300px] xl:w-[350px]">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none overflow-visible -z-10"
              viewBox="0 0 350 350"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle
                cx="175"
                cy="175"
                r="168"
                stroke={accentColor}
                strokeWidth="1"
                strokeOpacity="0.16"
              />
              <circle
                cx="175"
                cy="175"
                r="142"
                stroke={accentColor}
                strokeWidth="1"
                strokeOpacity="0.24"
              />
            </svg>

            <div
              className="relative rounded-full p-2.5 border bg-white/95 shadow-[0_16px_40px_rgba(11,19,32,0.07)] flex flex-col items-center justify-center"
              style={{
                borderColor: `${accentColor}33`,
              }}
            >
              <div
                className="relative w-44 h-44 xl:w-52 xl:h-52 rounded-full overflow-hidden border border-slate-200/90 shadow-inner flex items-center justify-center"
                style={{
                  backgroundColor: `${accentColor}08`,
                }}
              >
                <Image
                  src={centerImage}
                  alt={centerLabel}
                  fill
                  sizes="(max-width: 1280px) 200px, 240px"
                  className="object-cover object-center transition-transform duration-500 hover:scale-105"
                  priority={false}
                />
                <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-black/5 pointer-events-none" />
              </div>
            </div>

            <div className="mt-4 text-center z-10">
              <span
                className="inline-flex items-center px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider font-plex bg-white border shadow-2xs text-slate-700"
                style={{
                  borderColor: `${accentColor}40`,
                }}
              >
                {centerLabel}
              </span>
            </div>
          </div>

          {/* Right 4 Provisions */}
          <div className="flex flex-col justify-between py-2 space-y-7 xl:space-y-9">
            {rightItems.map((item, idx) => {
              const actualIdx = idx + 4;
              const isHovered = activeIdx === actualIdx;
              return (
                <div
                  key={actualIdx}
                  className="group flex items-center justify-start gap-3.5 xl:gap-4 transition-all duration-200 cursor-default"
                  onMouseEnter={() => setActiveIdx(actualIdx)}
                  onMouseLeave={() => setActiveIdx(null)}
                >
                  {/* Solid Hairline Connector */}
                  <div
                    className="shrink-0 w-8 xl:w-14 border-t transition-all duration-200"
                    style={{
                      borderColor: isHovered ? accentColor : "#CBD5E1",
                    }}
                    aria-hidden="true"
                  />

                  {/* Typographic Index Marker */}
                  <div
                    className="w-10 h-10 border bg-white flex items-center justify-center shrink-0 font-plex text-xs font-semibold tabular-nums transition-all duration-200"
                    style={{
                      borderColor: isHovered ? accentColor : "#CBD5E1",
                      backgroundColor: isHovered ? `${accentColor}0C` : "#FFFFFF",
                      color: isHovered ? accentColor : "#1B3A6B",
                    }}
                  >
                    {String(actualIdx + 1).padStart(2, "0")}
                  </div>

                  <div className="text-left">
                    <h3
                      className="text-sm xl:text-[15px] font-semibold font-plex tracking-tight transition-colors duration-200"
                      style={{ color: isHovered ? accentColor : "#0B1320" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-plex leading-relaxed mt-0.5 max-w-[260px] xl:max-w-[280px]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Timeline (< lg) */}
      <div className="block lg:hidden max-w-lg mx-auto">
        <div className="flex flex-col items-center mb-8">
          <div
            className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border border-slate-200 shadow-md flex items-center justify-center p-1 bg-white"
            style={{
              backgroundColor: `${accentColor}08`,
              borderColor: `${accentColor}40`,
            }}
          >
            <Image
              src={centerImage}
              alt={centerLabel}
              fill
              sizes="180px"
              className="object-cover object-center rounded-full"
              priority={false}
            />
          </div>

          <div className="mt-3.5">
            <span
              className="inline-flex items-center px-3 py-1 text-[11px] font-semibold uppercase tracking-wider font-plex bg-white border border-slate-200 shadow-2xs text-slate-700"
              style={{ borderColor: `${accentColor}50` }}
            >
              {centerLabel}
            </span>
          </div>

          <div className="w-px h-7 bg-slate-300 mt-3" aria-hidden="true" />
        </div>

        <div className="relative pl-10 sm:pl-12 space-y-5">
          <div
            className="absolute left-[15px] sm:left-[19px] top-2 bottom-3 w-px bg-slate-300"
            aria-hidden="true"
          />

          {items.map((item, idx) => (
            <div key={idx} className="relative flex items-start">
              <div
                className="absolute -left-10 sm:-left-12 mt-0.5 w-8 h-8 border bg-white font-plex text-[11px] font-semibold tabular-nums flex items-center justify-center shrink-0 z-10"
                style={{
                  borderColor: `${accentColor}80`,
                  color: accentColor,
                }}
              >
                {String(idx + 1).padStart(2, "0")}
              </div>

              <div className="bg-slate-50/70 border border-slate-200/80 p-3.5 w-full">
                <h3 className="text-sm sm:text-[15px] font-semibold text-navy font-plex leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 font-plex leading-relaxed mt-1">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
