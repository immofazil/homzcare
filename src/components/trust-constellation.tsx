"use client";

import React from "react";
import { HiOutlineShieldCheck, HiOutlineCheckBadge, HiOutlineClock } from "react-icons/hi2";

export function TrustConstellation({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative w-full max-w-[580px] mx-auto ${className}`}
      aria-label="Homzcare Smart Trust Constellation"
    >
      {/* DESKTOP / TABLET HUD COMPOSITION */}
      <div className="relative w-full aspect-[560/420] min-h-[380px] sm:min-h-[420px] hidden sm:flex items-center justify-center">
        {/* Layer 0: Background Ambient Glows */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0" aria-hidden="true">
          <div className="w-64 h-64 rounded-full bg-emerald-500/15 blur-3xl animate-pulse translate-x-8" />
          <div className="w-72 h-72 rounded-full bg-sky-500/15 blur-3xl -translate-y-4 translate-x-4" />
        </div>

        {/* Layer 1: SVG HUD Network Connector Lines & Orbit Rings */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-10"
          viewBox="0 0 560 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="lineGrad1" x1="410" y1="157" x2="430" y2="52" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00E575" stopOpacity="1" />
              <stop offset="1" stopColor="#00E575" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="lineGrad2" x1="357" y1="205" x2="300" y2="205" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00E575" stopOpacity="1" />
              <stop offset="1" stopColor="#00E575" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="lineGrad3" x1="410" y1="253" x2="430" y2="365" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00E575" stopOpacity="1" />
              <stop offset="1" stopColor="#00E575" stopOpacity="0.4" />
            </linearGradient>
            <filter id="hubGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#00E575" floodOpacity="0.45" />
            </filter>
          </defs>

          {/* 1. Extended Connector Line: Hub Top-Right -> SAFE. SMART. SECURED. Bottom Edge */}
          <line
            x1="410"
            y1="157"
            x2="430"
            y2="52"
            stroke="rgba(0, 229, 117, 0.45)"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          <line
            x1="410"
            y1="157"
            x2="430"
            y2="52"
            stroke="url(#lineGrad1)"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            className="animate-[signal-flow_2.5s_linear_infinite]"
          />

          {/* 2. Signal Beam: Hub Left (NOT Touching Quality Solutions, stops at x=300 with 55px clearance) */}
          <line
            x1="357"
            y1="205"
            x2="300"
            y2="205"
            stroke="rgba(0, 229, 117, 0.45)"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          <line
            x1="357"
            y1="205"
            x2="300"
            y2="205"
            stroke="url(#lineGrad2)"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            className="animate-[signal-flow_2.2s_linear_infinite]"
          />

          {/* 3. Extended Connector Line: Hub Bottom-Right -> 24/7 SUPPORT Top Edge */}
          <line
            x1="410"
            y1="253"
            x2="430"
            y2="365"
            stroke="rgba(0, 229, 117, 0.45)"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          <line
            x1="410"
            y1="253"
            x2="430"
            y2="365"
            stroke="url(#lineGrad3)"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            className="animate-[signal-flow_2.5s_linear_infinite]"
          />

          {/* ================= CENTRAL SMART HUB (Shifted Right to x=405) ================= */}
          <g transform="translate(405, 205)">
            {/* Central Glass Orb Hub Body */}
            <circle
              cx="0"
              cy="0"
              r="48"
              fill="#060c1a"
              stroke="#00E575"
              strokeWidth="2"
              filter="url(#hubGlow)"
            />
            <circle
              cx="0"
              cy="0"
              r="47"
              fill="rgba(0, 229, 117, 0.08)"
            />

            {/* Smart House Icon Inside Orb */}
            <g transform="translate(0, -18) scale(0.95)">
              <circle cx="0" cy="0" r="14" fill="rgba(0, 229, 117, 0.2)" stroke="rgba(0, 229, 117, 0.4)" strokeWidth="1" />
              <path
                d="M-6 -1 L0 -7 L6 -1 V6 A1 1 0 0 1 5 7 H-5 A1 1 0 0 1 -6 6 Z"
                stroke="#00E575"
                strokeWidth="1.8"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M-2 7 V1 H2 V7"
                stroke="#00E575"
                strokeWidth="1.8"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Hub Titles */}
            <text
              x="0"
              y="11"
              textAnchor="middle"
              fill="#6EE7B7"
              fontSize="9"
              fontWeight="900"
              letterSpacing="1.5"
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              HOMZCARE
            </text>
            <text
              x="0"
              y="24"
              textAnchor="middle"
              fill="rgba(255, 255, 255, 0.8)"
              fontSize="8"
              fontWeight="700"
              letterSpacing="1"
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              SMART HUB
            </text>
          </g>
        </svg>

        {/* ================= LAYER 3: OUTER FLOATING BADGES (Non-Overlapping Triad) ================= */}

        {/* NODE 1: SAFE. SMART. SECURED. (Top Right) */}
        <div
          className="absolute top-[10px] right-0 z-30 transition-all duration-300 hover:scale-105"
        >
          <div className="relative group overflow-hidden rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/20 hover:border-emerald-400/60 p-3 sm:p-3.5 shadow-[0_15px_35px_rgba(0,0,0,0.5)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,117,0.35)]">
            <div className="absolute top-0 right-0 w-16 h-1 bg-gradient-to-l from-emerald-400 to-transparent" />
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-navy/40 border border-emerald-400/40 text-emerald-400 shadow-inner">
                <HiOutlineShieldCheck className="h-5 w-5 drop-shadow-[0_0_6px_rgba(0,229,117,0.6)]" />
              </div>
              <div className="flex flex-col text-left pr-2">
                <div className="text-[13px] sm:text-[14px] font-black tracking-wider uppercase leading-tight text-white flex items-center gap-1.5">
                  <span>SAFE.</span>
                  <span>SMART.</span>
                  <span className="text-emerald-400">SECURED.</span>
                </div>
                <div className="mt-0.5 text-[9px] sm:text-[9.5px] font-bold uppercase tracking-wider text-emerald-300/90">
                  LICENSED & DEWA CERTIFIED
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* NODE 2: QUALITY SOLUTIONS (Middle-Left, shifted down to top-[180px]) */}
        <div
          className="absolute top-[180px] left-0 z-30 transition-all duration-300 hover:scale-105 max-w-[235px] sm:max-w-[245px]"
        >
          <div className="relative group overflow-hidden rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/20 hover:border-sky-400/60 p-3 sm:p-3.5 shadow-[0_15px_35px_rgba(0,0,0,0.5)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,189,248,0.35)]">
            <div className="absolute top-0 left-0 w-16 h-1 bg-gradient-to-r from-sky-400 to-transparent" />
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-navy/40 border border-sky-400/40 text-sky-400 shadow-inner">
                <HiOutlineCheckBadge className="h-5 w-5 drop-shadow-[0_0_6px_rgba(56,189,248,0.6)]" />
              </div>
              <div className="flex flex-col text-left pr-1">
                <div className="text-[13px] sm:text-[14px] font-black tracking-wider uppercase leading-tight text-white">
                  <span>QUALITY </span>
                  <span className="text-sky-400">SOLUTIONS</span>
                </div>
                <div className="mt-0.5 text-[9px] sm:text-[9.5px] font-bold uppercase tracking-wider text-sky-300/90">
                  SIRA COMPLIANT HARDWARE
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* NODE 3: 24/7 SUPPORT (Bottom Right) */}
        <div
          className="absolute bottom-[15px] right-0 z-30 transition-all duration-300 hover:scale-105"
        >
          <div className="relative group overflow-hidden rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/20 hover:border-emerald-400/60 p-3 sm:p-3.5 shadow-[0_15px_35px_rgba(0,0,0,0.5)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,117,0.35)]">
            <div className="absolute top-0 right-0 w-16 h-1 bg-gradient-to-l from-emerald-400 to-transparent" />
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-navy/40 border border-emerald-400/40 text-emerald-400 shadow-inner">
                <HiOutlineClock className="h-5 w-5 drop-shadow-[0_0_6px_rgba(0,229,117,0.6)]" />
              </div>
              <div className="flex flex-col text-left pr-2">
                <div className="text-[13px] sm:text-[14px] font-black tracking-wider uppercase leading-tight text-white flex items-center gap-1.5">
                  <span className="text-emerald-400">24/7</span>
                  <span>SUPPORT</span>
                </div>
                <div className="mt-0.5 text-[9px] sm:text-[9.5px] font-bold uppercase tracking-wider text-emerald-300/90">
                  30-MIN RAPID ARRIVAL
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE INTERCONNECTED NETWORK COMPOSITION */}
      <div className="sm:hidden flex flex-col gap-3.5 relative mt-6 pt-4 border-t border-white/15">
        {/* Mobile Central Spine */}
        <div className="absolute left-7 top-6 bottom-6 w-0.5 bg-gradient-to-b from-emerald-400 via-sky-400 to-emerald-400 opacity-40" />

        {/* Mobile Node 1 */}
        <div className="relative z-10 flex items-center gap-3 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/20 p-3 shadow-lg">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-400">
            <HiOutlineShieldCheck className="h-5 w-5" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[13px] font-black tracking-wider uppercase leading-tight text-white">
              SAFE. SMART. <span className="text-emerald-400">SECURED.</span>
            </span>
            <span className="text-[10px] font-semibold text-emerald-300/90 uppercase tracking-wide">
              LICENSED & DEWA CERTIFIED
            </span>
          </div>
        </div>

        {/* Mobile Node 2 */}
        <div className="relative z-10 flex items-center gap-3 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/20 p-3 shadow-lg">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/20 border border-sky-400/40 text-sky-400">
            <HiOutlineCheckBadge className="h-5 w-5" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[13px] font-black tracking-wider uppercase leading-tight text-white">
              QUALITY <span className="text-sky-400">SOLUTIONS</span>
            </span>
            <span className="text-[10px] font-semibold text-sky-300/90 uppercase tracking-wide">
              SIRA COMPLIANT HARDWARE
            </span>
          </div>
        </div>

        {/* Mobile Node 3 */}
        <div className="relative z-10 flex items-center gap-3 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/20 p-3 shadow-lg">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-400">
            <HiOutlineClock className="h-5 w-5" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[13px] font-black tracking-wider uppercase leading-tight text-white">
              <span className="text-emerald-400">24/7</span> SUPPORT
            </span>
            <span className="text-[10px] font-semibold text-emerald-300/90 uppercase tracking-wide">
              30-MIN RAPID ARRIVAL
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrustConstellation;
