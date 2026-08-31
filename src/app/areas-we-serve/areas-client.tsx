"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { type Area } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";
import {
  HiOutlineMagnifyingGlass,
  HiOutlineMapPin,
  HiOutlineClock,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

export interface AreasClientProps {
  areas: Area[];
}

interface SectorGroup {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  slugs: string[];
}

const SECTORS: SectorGroup[] = [
  {
    id: "coastal",
    name: "Coastal & Waterfront Islands",
    tagline: "Ultra-luxury beachfront villas, private marinas & beachfront residences",
    icon: "🌊",
    slugs: ["palm-jumeirah", "dubai-marina", "jbr"],
  },
  {
    id: "downtown",
    name: "Downtown & Metropolitan Corridor",
    tagline: "High-density smart penthouses, commercial towers & canal apartments",
    icon: "🏙️",
    slugs: ["downtown-dubai", "business-bay", "jlt"],
  },
  {
    id: "villas",
    name: "Golf & Master-Planned Villa Estates",
    tagline: "Private architectural family mansions, gated communities & expansive grounds",
    icon: "⛳",
    slugs: ["dubai-hills-estate", "al-barsha"],
  },
  {
    id: "historic",
    name: "Historic & Commercial Trading Hubs",
    tagline: "Traditional residential compounds, multi-tenant offices & heritage districts",
    icon: "🏺",
    slugs: ["bur-dubai", "deira"],
  },
];

const DEVELOPER_ACCREDITATIONS = [
  { name: "Emaar Properties", badge: "Approved Contractor", desc: "Gate passes & permits for Downtown, Dubai Hills, Marina" },
  { name: "Nakheel Communities", badge: "SIRA & Security Verified", desc: "Fast-track access for Palm Jumeirah & JBR" },
  { name: "Meraas & Dubai Properties", badge: "Direct Compliance", desc: "Work authorizations for Bluewaters, City Walk & Business Bay" },
  { name: "Damac & Private Freehold", badge: "Licensed Dispatch", desc: "Authorized technical access across all private towers" },
];

export function AreasClient({ areas }: AreasClientProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSector, setSelectedSector] = useState<string>("all");

  const filteredAreas = useMemo(() => {
    let result = areas;

    if (selectedSector !== "all") {
      const sector = SECTORS.find((s) => s.id === selectedSector);
      if (sector) {
        result = result.filter((a) => sector.slugs.includes(a.slug));
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.landmark.toLowerCase().includes(q) ||
          a.nearby.some((n) => n.toLowerCase().includes(q)) ||
          a.propertyTag?.toLowerCase().includes(q) ||
          a.popularServices?.some((s) => s.toLowerCase().includes(q))
      );
    }

    return result;
  }, [areas, selectedSector, searchQuery]);

  return (
    <div className="w-full">
      {/* Search & Sector Navigation Controls */}
      <div className="mb-14 space-y-6">
        {/* Instant Search Bar */}
        <div className="relative max-w-2xl">
          <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-mute" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search community or landmark (e.g. Palm, Burj Khalifa, Marina, Dubai Hills)..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-line bg-soft text-navy placeholder:text-ink-mute text-sm font-medium focus:outline-none focus:ring-2 focus:ring-navy/20 focus:bg-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-ink-mute hover:text-navy"
            >
              Clear
            </button>
          )}
        </div>

        {/* Sector Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-line/60">
          <button
            type="button"
            onClick={() => setSelectedSector("all")}
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
              selectedSector === "all"
                ? "bg-navy text-white shadow-xs ring-2 ring-navy/20"
                : "bg-soft text-ink-soft hover:bg-soft-2 hover:text-navy"
            }`}
          >
            <span>All 10 Dubai Districts</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                selectedSector === "all" ? "bg-green text-white" : "bg-line text-ink-mute"
              }`}
            >
              {areas.length}
            </span>
          </button>

          {SECTORS.map((sector) => {
            const isActive = selectedSector === sector.id;
            const count = sector.slugs.length;

            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => setSelectedSector(sector.id)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-navy text-white shadow-xs ring-2 ring-navy/20"
                    : "bg-soft text-ink-soft hover:bg-soft-2 hover:text-navy"
                }`}
              >
                <span>{sector.icon}</span>
                <span>{sector.name}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                    isActive ? "bg-green text-white" : "bg-line text-ink-mute"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ATLAS DISTRICT DOSSIERS GRID (Bespoke Luxury Layout) */}
      {filteredAreas.length === 0 ? (
        <div className="py-16 text-center">
          <HiOutlineMapPin className="h-12 w-12 text-ink-mute mx-auto mb-3" />
          <h3 className="text-xl font-bold text-navy font-heading">No community matched your search</h3>
          <p className="text-sm text-ink-soft mt-1">
            We serve all of Dubai! Contact our central engineering dispatch for custom coverage.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedSector("all");
            }}
            className="mt-4 btn btn-outline !py-2 !px-4 text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {filteredAreas.map((area, idx) => {
            const indexFormatted = String(areas.indexOf(area) + 1).padStart(2, "0");

            return (
              <div
                key={area.slug}
                className="group flex flex-col rounded-3xl overflow-hidden border border-line/80 bg-white shadow-2xs hover:shadow-xl hover:border-green/50 transition-all duration-300"
              >
                {/* Cinematic Photographic Stage Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                  {area.image && (
                    <Image
                      src={area.image}
                      alt={area.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/40 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-semibold border border-white/15">
                      <span className="text-emerald-400 font-bold font-heading">#{indexFormatted}</span>
                      <span>{area.category || "Dubai District"}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green/90 backdrop-blur-md text-white text-xs font-bold shadow-xs">
                      <HiOutlineClock className="h-3.5 w-3.5" />
                      <span>{area.avgResponseTime || "Same-Day Dispatch"}</span>
                    </span>
                  </div>

                  {/* Bottom District Title on Image */}
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <div className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-400 font-heading mb-0.5">
                      {area.propertyTag || "Premier Dubai Property"}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-heading">
                      {area.name}
                    </h3>
                  </div>
                </div>

                {/* District Atlas Dossier Details */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    {/* Landmark & Proximity Line */}
                    <div className="flex items-center gap-2 text-xs font-semibold text-ink-mute mb-3">
                      <HiOutlineMapPin className="h-4 w-4 text-green shrink-0" />
                      <span>Anchor: <strong className="text-navy font-bold">{area.landmark}</strong></span>
                      <span>•</span>
                      <span>Connected: {area.nearby.slice(0, 2).join(", ")}</span>
                    </div>

                    {/* Community Profile & Engineering Scope */}
                    <p className="text-sm text-ink-soft leading-relaxed font-sans">
                      {area.description}
                    </p>

                    {/* Top Requested Smart Upgrades in this Area */}
                    {area.popularServices && (
                      <div className="mt-4 pt-4 border-t border-line/60">
                        <div className="text-[11px] font-extrabold text-navy uppercase tracking-wider mb-2 font-heading">
                          Primary Engineering Demands in {area.name}:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {area.popularServices.map((svc) => (
                            <span
                              key={svc}
                              className="px-2.5 py-1 rounded-lg bg-soft text-navy text-xs font-semibold border border-line/60"
                            >
                              {svc}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Direct Contact & WhatsApp Dispatch */}
                  <div className="pt-4 border-t border-line/60 flex flex-col sm:flex-row items-center gap-3">
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                        `Hello Homzcare, I am requesting technical/smart home service in ${area.name}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary flex-1 w-full sm:w-auto !py-2.5 !px-4 text-xs sm:text-sm font-bold justify-center shadow-xs"
                    >
                      <FaWhatsapp className="h-4 w-4" />
                      <span>Inquire in {area.name}</span>
                    </a>

                    <Link
                      href="/contact"
                      className="btn btn-outline flex-1 w-full sm:w-auto !py-2.5 !px-4 text-xs sm:text-sm font-bold justify-center"
                    >
                      <span>Book On-Site Survey</span>
                      <HiOutlineArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* DEVELOPER WORK PERMIT & GATE PASS COMPLIANCE ACCORD */}
      <section className="mt-24 pt-16 border-t border-line/80">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <div className="text-xs font-extrabold uppercase tracking-widest text-green font-heading mb-1">
            Full Municipal & Developer Authorization
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
            Developer Gate Pass & Work Permit Protocol
          </h2>
          <p className="text-sm text-ink-soft font-sans mt-2">
            Homzcare manages all community gate pass authorizations, SIRA security registrations, and contractor access paperwork directly:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEVELOPER_ACCREDITATIONS.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-soft/70 border border-line/70 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-sm font-bold text-navy font-heading">{item.name}</h4>
                  <HiOutlineShieldCheck className="h-4 w-4 text-green shrink-0" />
                </div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-green font-heading mb-2">
                  {item.badge}
                </div>
                <p className="text-xs text-ink-soft font-sans leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AreasClient;
