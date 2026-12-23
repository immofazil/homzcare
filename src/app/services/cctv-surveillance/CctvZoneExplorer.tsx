"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import gateImg from "@/assets/images/cctv_perimeter_gate_1798035535015.jpg";
import eavesImg from "@/assets/images/cctv_villa_hero_1798035530702.jpg";
import gardenImg from "@/assets/images/cctv_night_optics_1798035533388.jpg";
import nvrImg from "@/assets/images/cctv_nvr_rack_1798035531631.jpg";

interface ZoneSpec {
  label: string;
  value: string;
}

interface SurveillanceZone {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  detail: string;
  image: StaticImageData;
  imageAlt: string;
  specs: ZoneSpec[];
}

const SURVEILLANCE_ZONES: SurveillanceZone[] = [
  {
    id: "driveway-gate",
    tabLabel: "Driveway & Gate",
    title: "Gate Approach and Vehicle Entry",
    summary:
      "Wide dynamic range optics handle harsh midday Dubai sun and bright car headlights at night without washing out faces or number plates.",
    detail:
      "We mount low-profile matte-white turret cameras along the gate fascia or soffit line so cables stay completely hidden inside conduit, keeping the villa elevation clean.",
    image: gateImg,
    imageAlt:
      "Matte-white IP67 turret CCTV camera mounted cleanly on a modern Dubai villa driveway gate fascia",
    specs: [
      { label: "Camera Style", value: "4K Metal Turret (8MP)" },
      { label: "Field of View", value: "2.8mm Wide-Angle / Varifocal" },
      { label: "Glare Handling", value: "120dB True WDR" },
      { label: "Weather Seal", value: "IP67 Dust & Heat Rated" },
      { label: "Cable Path", value: "Concealed Cat6 PoE Conduit" },
    ],
  },
  {
    id: "perimeter-eaves",
    tabLabel: "Perimeter & Eaves",
    title: "Full Roofline and Side-Passage Coverage",
    summary:
      "Overlapping sightlines along perimeter boundary walls eliminate blind spots around side walkways, maid entrances, and service gates.",
    detail:
      "Every exterior dome is tucked under roof eaves or timber soffits and sealed against sandstorms and 50°C ambient temperatures, drawing power and video over one shielded cable.",
    image: eavesImg,
    imageAlt:
      "Discreet architectural dome CCTV camera integrated into warm recessed soffit lighting on a dusk Dubai villa",
    specs: [
      { label: "Camera Style", value: "4K Vandal-Resistant Dome (IK10)" },
      { label: "Smart Alerts", value: "Human & Vehicle Classification" },
      { label: "Mounting Height", value: "2.8m to 3.4m Under Eaves" },
      { label: "Weather Seal", value: "IP67 Sealed Aluminum Housing" },
      { label: "Cable Path", value: "Internal Roof Void & Soffit" },
    ],
  },
  {
    id: "garden-pool",
    tabLabel: "Garden & Pool",
    title: "Low-Light Courtyard and Rear Access",
    summary:
      "Large-aperture low-light sensors maintain crisp color detail across landscaped gardens, travertine patios, and poolside boundaries after dusk.",
    detail:
      "Instead of harsh floodlights that disturb outdoor dining areas, calibrated starlight optics use existing garden pathway lighting to deliver clear night footage with minimal false motion alerts.",
    image: gardenImg,
    imageAlt:
      "Twilight Dubai villa courtyard, olive trees, and pool area monitored with full-color low-light surveillance optics",
    specs: [
      { label: "Night Optics", value: "Full-Color Low-Light + 30m IR" },
      { label: "Aperture", value: "F1.0 Large-Sensor Lens" },
      { label: "False Alert Filter", value: "Ignores Trees, Pets & Shadows" },
      { label: "Weather Seal", value: "IP67 Corrosion-Resistant Finish" },
      { label: "Privacy Masking", value: "Neighboring Plot Zones Blocked" },
    ],
  },
  {
    id: "nvr-rack",
    tabLabel: "NVR & Rack Room",
    title: "Structured Patching and Private Local Storage",
    summary:
      "All camera feeds terminate inside a neatly dressed wall cabinet housing a dedicated 4K NVR with surveillance-grade hard drives.",
    detail:
      "Every Cat6 run is labeled by zone, tested for line integrity, and paired with encrypted mobile viewing so your recordings stay private inside your home with zero monthly cloud fees.",
    image: nvrImg,
    imageAlt:
      "Structured residential wall-mounted network rack with neatly combed blue Cat6 PoE cabling and 4K NVR chassis",
    specs: [
      { label: "Recorder", value: "4K H.265+ PoE NVR (4 to 16 Ch)" },
      { label: "Storage Drives", value: "4TB to 16TB Surveillance HDD" },
      { label: "Retention Window", value: "30 to 90 Days Continuous" },
      { label: "Remote Access", value: "Encrypted iOS, Android & Desktop" },
      { label: "Cloud Fees", value: "AED 0 Forever (Local Ownership)" },
    ],
  },
];

export function CctvZoneExplorer() {
  const [activeId, setActiveId] = useState<string>(SURVEILLANCE_ZONES[0].id);
  const activeZone =
    SURVEILLANCE_ZONES.find((zone) => zone.id === activeId) ??
    SURVEILLANCE_ZONES[0];

  return (
    <div>
      {/* Hairline Segmented Zone Selector */}
      <div
        role="tablist"
        aria-label="Dubai villa surveillance coverage zones"
        className="flex flex-wrap gap-x-8 gap-y-2 border-b border-slate-200"
      >
        {SURVEILLANCE_ZONES.map((zone, idx) => {
          const isActive = zone.id === activeZone.id;
          return (
            <button
              key={zone.id}
              id={`zone-tab-${zone.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`zone-panel-${zone.id}`}
              onClick={() => setActiveId(zone.id)}
              className={`relative pb-4 pt-1 text-left font-sans text-sm sm:text-[15px] font-semibold transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:text-[#10254D] ${
                isActive
                  ? "text-[#10254D]"
                  : "text-slate-500 hover:text-[#10254D]"
              }`}
            >
              <span className="mr-2 font-mono text-xs tabular-nums text-slate-400">
                0{idx + 1}
              </span>
              <span>{zone.tabLabel}</span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-[-1px] h-[2px] transition-opacity duration-200 ${
                  isActive ? "bg-[#10254D] opacity-100" : "opacity-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Active Zone Content */}
      <div
        id={`zone-panel-${activeZone.id}`}
        role="tabpanel"
        aria-labelledby={`zone-tab-${activeZone.id}`}
        className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
      >
        {/* Left 7 cols: Full-bleed crisp editorial photography (zero text overlay) */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
            <Image
              key={activeZone.id}
              src={activeZone.image}
              alt={activeZone.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center transition-opacity duration-200"
            />
          </div>
        </div>

        {/* Right 5 cols: Architectural explanation & hairline technical specification list */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl sm:text-[26px] font-bold font-heading text-[#10254D] tracking-tight leading-snug">
              {activeZone.title}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed font-sans">
              {activeZone.summary}
            </p>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed font-sans">
              {activeZone.detail}
            </p>
          </div>

          <dl className="mt-7 divide-y divide-slate-200 border-y border-slate-200 tabular-nums">
            {activeZone.specs.map((spec) => (
              <div
                key={spec.label}
                className="py-3 flex items-baseline justify-between gap-4 text-sm"
              >
                <dt className="text-slate-500 font-medium shrink-0">
                  {spec.label}
                </dt>
                <dd className="text-right font-semibold text-[#10254D]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
