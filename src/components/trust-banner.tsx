import type { ReactNode } from "react";

export function ShieldIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      className={`${className} shrink-0`}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22 4L8 9.5V20.5C8 30.5 14.5 37.5 22 40C29.5 37.5 36 30.5 36 20.5V9.5L22 4Z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 21L20 26L29 16"
        stroke="#00A651"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function QualityRosetteIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      className={`${className} shrink-0`}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Rosette scalloped edge */}
      <path
        d="M22 3.5L24.8 5.6L28.2 5.2L30.2 8L33.6 8.7L34.6 12L37.4 13.8L37.2 17.2L39.2 19.8L37.8 23L38.9 26.2L36.4 28.6L36.5 32L33.3 33.3L32.2 36.5L28.8 36.6L26.8 39.4L23.6 38.3L22 40.5L20.4 38.3L17.2 39.4L15.2 36.6L11.8 36.5L10.7 33.3L7.5 32L7.6 28.6L5.1 26.2L6.2 23L4.8 19.8L6.8 17.2L6.6 13.8L9.4 12L10.4 8.7L13.8 8L15.8 5.2L19.2 5.6L22 3.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Inner white circle */}
      <circle cx="22" cy="22" r="10.5" fill="white" />
      <path
        d="M17 22L20.5 25.5L27 18.5"
        stroke="#00A651"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom ribbons */}
      <path
        d="M15 32L12 41L17 38.5L21 41L19 32"
        fill="currentColor"
      />
      <path
        d="M29 32L32 41L27 38.5L23 41L25 32"
        fill="currentColor"
      />
    </svg>
  );
}

export function Support24Icon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      className={`${className} shrink-0`}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Circular cycle arrow */}
      <path
        d="M22 6C30.8366 6 38 13.1634 38 22C38 30.8366 30.8366 38 22 38C14.28 38 7.84 32.53 6.32 25.2"
        stroke="url(#supportArrowGrad)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Arrowhead */}
      <path
        d="M32 7.5L38.5 6L37 12.5"
        fill="#00A651"
        stroke="#00A651"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Center 24 */}
      <text
        x="22"
        y="27"
        textAnchor="middle"
        fill="currentColor"
        fontWeight="800"
        fontSize="15"
        fontFamily="sans-serif"
        letterSpacing="-0.5px"
      >
        24
      </text>
      <defs>
        <linearGradient id="supportArrowGrad" x1="6" y1="6" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" stopOpacity="0.85" />
          <stop offset="0.7" stopColor="#00A651" />
          <stop offset="1" stopColor="#00A651" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export const OFFICIAL_BADGES = [
  {
    id: "safe-smart-served",
    lines: ["SAFE.", "SMART.", "SERVED."],
    title: "Safe. Smart. Served.",
    desc: "Licensed, background-verified Dubai technical specialists adhering to the highest safety and DEWA regulations.",
    icon: <ShieldIcon className="h-11 w-11 text-white" />,
    iconLight: <ShieldIcon className="h-11 w-11 text-navy" />,
  },
  {
    id: "quality-solutions",
    lines: ["QUALITY", "SOLUTIONS"],
    title: "Quality Solutions",
    desc: "Top-tier SIRA-compliant hardware, neat concealed cabling, and guaranteed workmanship backed by warranty.",
    icon: <QualityRosetteIcon className="h-11 w-11 text-white" />,
    iconLight: <QualityRosetteIcon className="h-11 w-11 text-navy" />,
  },
  {
    id: "24-7-support",
    lines: ["24/7", "SUPPORT"],
    title: "24/7 Support",
    desc: "Round-the-clock emergency technical response across all major Dubai communities with 30-minute fast arrival.",
    icon: <Support24Icon className="h-11 w-11 text-white" />,
    iconLight: <Support24Icon className="h-11 w-11 text-navy" />,
  },
];

/**
 * Full-width Official Gradient Banner matching the flyer aesthetic.
 */
export function OfficialTrustBanner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#074EA2] via-[#007DC5] to-[#00A651] p-5 sm:p-7 text-white shadow-xl ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/25">
        {OFFICIAL_BADGES.map((b) => (
          <div
            key={b.id}
            className="flex items-center gap-3.5 w-full sm:w-auto sm:flex-1 justify-center first:pt-0 pt-4 sm:pt-0 first:pl-0 sm:pl-6 first:sm:pl-0"
          >
            <div className="shrink-0">{b.icon}</div>
            <div className="flex flex-col text-left">
              {b.lines.map((line, idx) => (
                <span
                  key={idx}
                  className="block text-[14px] sm:text-[15px] font-black tracking-wider uppercase leading-tight text-white"
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 3 Feature Cards replacing the old 5 promises on the homepage.
 */
export function OfficialTrustCards({ className = "" }: { className?: string }) {
  return (
    <div className={`grid md:grid-cols-3 gap-6 ${className}`}>
      {OFFICIAL_BADGES.map((b) => (
        <div
          key={b.id}
          className="card group flex flex-col p-6 rounded-2xl bg-white border border-line/80 hover:border-green hover:shadow-lg transition-all duration-200"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy/5 via-navy/10 to-green/10 text-navy group-hover:scale-105 transition-transform duration-200">
              {b.iconLight}
            </div>
            <div>
              {b.lines.map((line, idx) => (
                <span
                  key={idx}
                  className="block text-[15px] font-black tracking-wider uppercase leading-tight text-navy"
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
          <p className="text-sm text-ink-soft leading-relaxed flex-1">{b.desc}</p>
        </div>
      ))}
    </div>
  );
}

/**
 * Hero section trust strip - 3 badges with icons, stacked text, and vertical dividers.
 */
export function HeroTrustBadges({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/25 px-5 py-3.5 sm:py-4 shadow-lg ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-3 divide-y sm:divide-y-0 sm:divide-x divide-white/20">
        {OFFICIAL_BADGES.map((b) => (
          <div
            key={b.id}
            className="flex items-center gap-3 w-full sm:w-auto sm:flex-1 justify-start sm:justify-center first:pt-0 pt-3 sm:pt-0 first:pl-0 sm:pl-5 first:sm:pl-0"
          >
            <div className="shrink-0">{b.icon}</div>
            <div className="flex flex-col text-left">
              {b.lines.map((line, idx) => (
                <span
                  key={idx}
                  className="block text-[13px] sm:text-[14px] font-black tracking-wider uppercase leading-[1.15] text-white drop-shadow-xs"
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

