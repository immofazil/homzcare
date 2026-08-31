"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { type Service } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";
import {
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineBolt,
  HiOutlinePhone,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

export interface ServicesClientProps {
  services: Service[];
}

interface DomainGroup {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  serviceSlugs: string[];
}

const DOMAINS: DomainGroup[] = [
  {
    id: "automation",
    name: "Smart Automation & Control",
    tagline: "Centralized intelligence, architectural scene lighting & acoustic theater integration",
    icon: "🏛️",
    serviceSlugs: ["smart-lighting", "home-automation", "audio-video-solutions"],
  },
  {
    id: "security",
    name: "Security & Access Infrastructure",
    tagline: "Dubai SIRA-compliant 4K optics, NVR encryption & biometric access control",
    icon: "🛡️",
    serviceSlugs: ["cctv-surveillance", "access-control"],
  },
  {
    id: "climate",
    name: "Property Systems & Climate Care",
    tagline: "VRF/Chiller AC optimization, DEWA-certified electrical & 24/7 maintenance concierge",
    icon: "⚡",
    serviceSlugs: ["ac-energy-management", "maintenance-support"],
  },
];

const SERVICE_IMAGES: Record<string, string> = {
  "cctv-surveillance":
    "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1200&q=80&auto=format&fit=crop",
  "smart-lighting":
    "https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&q=80&auto=format&fit=crop",
  "access-control":
    "https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&q=80&auto=format&fit=crop",
  "home-automation":
    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200&q=80&auto=format&fit=crop",
  "ac-energy-management":
    "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&q=80&auto=format&fit=crop",
  "audio-video-solutions":
    "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1200&q=80&auto=format&fit=crop",
  "maintenance-support":
    "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&q=80&auto=format&fit=crop",
};

const SERVICE_PROTOCOLS: Record<string, { protocols: string[]; warranty: string }> = {
  "cctv-surveillance": {
    protocols: ["4K PoE IP Optics", "H.265+ Compression", "SIRA Standard NVR", "Mobile AES-256"],
    warranty: "1-Year Hardware & Workmanship",
  },
  "smart-lighting": {
    protocols: ["Lutron HomeWorks", "KNX / DALI", "Zigbee 3.0 / Matter", "Apple HomeKit & Alexa"],
    warranty: "2-Year Systems Guarantee",
  },
  "access-control": {
    protocols: ["Biometric Facial ID", "RFID & Bluetooth BLE", "Video Intercom SIP", "Magnetic Fail-Safe"],
    warranty: "1-Year Comprehensive Support",
  },
  "home-automation": {
    protocols: ["Control4 / Crestron", "KNX Central Bus", "Tuya / Matter IoT", "Multi-Sensory Scenes"],
    warranty: "2-Year System Integrator SLA",
  },
  "ac-energy-management": {
    protocols: ["Smart Thermostat PID", "Chiller Flow Balancers", "Anti-Corrosion Coating", "Indoor Air AQI"],
    warranty: "Full Summer Cooling Guarantee",
  },
  "audio-video-solutions": {
    protocols: ["Dolby Atmos 7.2.4", "Dante Audio over IP", "eARC 4K/120Hz", "Acoustic Tuning DSP"],
    warranty: "1-Year Precision Calibration",
  },
  "maintenance-support": {
    protocols: ["DEWA Certified Techs", "Municipal Sanitization", "24/7 Rapid Dispatch", "Itemized Fixed Quotes"],
    warranty: "100% Satisfaction Re-visit Free",
  },
};

const PROPERTY_BUNDLES = [
  {
    type: "Luxury Villa",
    icon: "🏡",
    idealFor: "Palm Jumeirah, Dubai Hills, Emirates Hills, Al Barsha",
    recommendedServices: [
      "Perimeter 4K SIRA CCTV & AI Tripwire",
      "Full Architectural Smart Lighting & Motorized Shades",
      "Multi-Zone Chiller AC Management & Energy AMC",
      "Whole-Home Wi-Fi 6 Mesh Cat6 Backhaul",
    ],
    summary: "Complete end-to-end security, climate, and lifestyle automation designed for multi-story estate properties.",
  },
  {
    type: "High-Rise Penthouse",
    icon: "🏙️",
    idealFor: "Downtown Dubai, Dubai Marina, Business Bay, JBR",
    recommendedServices: [
      "Keyless Biometric Smart Locks & Video Doorbell",
      "Non-Invasive Smart Dimming & Mood Scenes",
      "Balcony Sealing & Acoustic Soundproofing",
      "Smart Thermostat & AC Air Quality Optimization",
    ],
    summary: "Non-invasive retrofit automation and climate protection engineered for high-altitude luxury apartments.",
  },
  {
    type: "Commercial Office / Showroom",
    icon: "🏢",
    idealFor: "DIFC, Business Bay, Media City, JLT Clusters",
    recommendedServices: [
      "SIRA-Approved Access Control & Time Attendance",
      "Structured Network Cabling & Server Rack Setup",
      "Automated Presentation AV & Video Wall Integration",
      "Annual Commercial Preventative Maintenance (AMC)",
    ],
    summary: "Enterprise-grade IT infrastructure, security compliance, and climate reliability for workspaces.",
  },
];

export function ServicesClient({ services }: ServicesClientProps) {
  const [activeDomain, setActiveDomain] = useState<string>("all");
  const [selectedProperty, setSelectedProperty] = useState<number>(0);

  const displayedDomains = useMemo(() => {
    if (activeDomain === "all") return DOMAINS;
    return DOMAINS.filter((d) => d.id === activeDomain);
  }, [activeDomain]);

  return (
    <div className="w-full">
      {/* 3 Master Engineering Domains Tabs */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-14 scrollbar-none border-b border-line/60">
        <button
          type="button"
          onClick={() => setActiveDomain("all")}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
            activeDomain === "all"
              ? "bg-navy text-white shadow-xs ring-2 ring-navy/20"
              : "bg-soft text-ink-soft hover:bg-soft-2 hover:text-navy"
          }`}
        >
          <span>All 7 Engineering Services</span>
          <span
            className={`px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${
              activeDomain === "all" ? "bg-green text-white" : "bg-line text-ink-mute"
            }`}
          >
            {services.length}
          </span>
        </button>

        {DOMAINS.map((domain) => {
          const isActive = activeDomain === domain.id;
          const count = domain.serviceSlugs.length;

          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => setActiveDomain(domain.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                isActive
                  ? "bg-navy text-white shadow-xs ring-2 ring-navy/20"
                  : "bg-soft text-ink-soft hover:bg-soft-2 hover:text-navy"
              }`}
            >
              <span>{domain.icon}</span>
              <span>{domain.name}</span>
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

      {/* DOMAIN SECTIONS & DOSSIER SHOWCASES */}
      <div className="space-y-20 md:space-y-28">
        {displayedDomains.map((domain, domainIdx) => {
          const domainServices = domain.serviceSlugs
            .map((slug) => services.find((s) => s.slug === slug))
            .filter(Boolean) as Service[];

          return (
            <section key={domain.id} className="relative">
              {/* Domain Category Header */}
              <div className="mb-10 pb-4 border-b border-line/80 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-widest text-green font-heading mb-1">
                    Engineering Domain 0{domainIdx + 1}
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy tracking-tight font-heading">
                    {domain.name}
                  </h2>
                  <p className="text-sm sm:text-base text-ink-soft mt-1 max-w-2xl font-sans">
                    {domain.tagline}
                  </p>
                </div>
              </div>

              {/* Asymmetrical Dossier Rows */}
              <div className="space-y-16 md:space-y-20">
                {domainServices.map((service, sIdx) => {
                  const isImageLeft = sIdx % 2 === 0;
                  const imgUrl =
                    SERVICE_IMAGES[service.slug] ||
                    "https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&q=80&auto=format&fit=crop";
                  const technicalSpecs = SERVICE_PROTOCOLS[service.slug] || {
                    protocols: ["Certified Dubai Standards", "Non-Invasive Install", "Warranty Protected"],
                    warranty: "1-Year Guarantee",
                  };

                  return (
                    <div
                      key={service.slug}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                    >
                      {/* Image Frame (6 Cols) */}
                      <div
                        className={`lg:col-span-6 ${
                          isImageLeft ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden bg-navy shadow-md group">
                          <Image
                            src={imgUrl}
                            alt={service.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 600px"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-60" />

                          {/* Top Protocol Pill */}
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-semibold border border-white/15">
                              <HiOutlineSparkles className="h-3.5 w-3.5 text-green" />
                              <span>Homzcare Certified</span>
                            </span>
                            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 font-heading">
                              Dubai, UAE
                            </span>
                          </div>

                          {/* Bottom Warranty Tag */}
                          <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-semibold flex items-center gap-2">
                            <HiOutlineShieldCheck className="h-4 w-4 text-green shrink-0" />
                            <span>{technicalSpecs.warranty}</span>
                          </div>
                        </div>
                      </div>

                      {/* Technical Dossier Content (6 Cols) */}
                      <div
                        className={`lg:col-span-6 flex flex-col justify-center ${
                          isImageLeft ? "lg:order-2" : "lg:order-1"
                        }`}
                      >
                        {/* Eyebrow & Number */}
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-extrabold text-green uppercase tracking-widest font-heading">
                            Service 0{services.indexOf(service) + 1}
                          </span>
                          <span className="text-line">•</span>
                          <span className="text-xs font-semibold text-ink-mute">
                            {service.shortName}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight font-heading mb-3">
                          {service.name}
                        </h3>

                        {/* Description */}
                        <p className="text-sm sm:text-base text-ink-soft leading-relaxed font-sans mb-5">
                          {service.intro || service.description}
                        </p>

                        {/* Hardware Protocols & Standards */}
                        <div className="mb-5 p-3.5 rounded-2xl bg-soft/70 border border-line/60">
                          <div className="text-[11px] font-extrabold uppercase tracking-wider text-navy mb-2 font-heading">
                            Engineered Standards & Protocols:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {technicalSpecs.protocols.map((proto) => (
                              <span
                                key={proto}
                                className="px-2.5 py-1 rounded-lg bg-white text-navy text-xs font-semibold border border-line/60 shadow-2xs"
                              >
                                {proto}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Key Deliverables (Top 3) */}
                        <div className="space-y-2 mb-6">
                          {service.included.slice(0, 3).map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-navy font-semibold font-sans"
                            >
                              <HiOutlineCheckCircle className="h-4 w-4 text-green shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>

                        {/* Action CTAs */}
                        <div className="pt-4 border-t border-line/60 flex flex-col sm:flex-row items-center gap-3">
                          <Link
                            href={`/services/${service.slug}`}
                            className="btn btn-navy flex-1 w-full sm:w-auto !py-2.5 !px-4 text-xs sm:text-sm font-bold justify-center"
                          >
                            <span>Explore Full Scope & Pricing</span>
                            <HiOutlineArrowRight className="h-4 w-4" />
                          </Link>

                          <a
                            href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                              `Hello Homzcare, I am inquiring about ${service.name} in Dubai.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary flex-1 w-full sm:w-auto !py-2.5 !px-4 text-xs sm:text-sm font-bold justify-center shadow-xs"
                          >
                            <FaWhatsapp className="h-4 w-4" />
                            <span>Consult an Engineer</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* INTERACTIVE PROPERTY SOLUTION RECOMMENDER */}
      <section className="mt-24 pt-16 border-t border-line/80">
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <div className="text-xs font-extrabold uppercase tracking-widest text-green font-heading mb-1">
            Tailored Engineering Blueprint
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
            Recommended Packages by Property Archetype
          </h2>
          <p className="text-sm text-ink-soft font-sans mt-2">
            Select your property type to view our standard bundled smart home and engineering configurations:
          </p>
        </div>

        {/* Property Selector Tabs */}
        <div className="flex justify-center gap-2 sm:gap-3 flex-wrap mb-8">
          {PROPERTY_BUNDLES.map((bundle, bIdx) => {
            const isSelected = selectedProperty === bIdx;
            return (
              <button
                key={bundle.type}
                type="button"
                onClick={() => setSelectedProperty(bIdx)}
                className={`inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-navy text-white shadow-md ring-2 ring-navy/30 scale-[1.02]"
                    : "bg-soft text-ink-soft hover:bg-soft-2 hover:text-navy"
                }`}
              >
                <span>{bundle.icon}</span>
                <span>{bundle.type}</span>
              </button>
            );
          })}
        </div>

        {/* Active Property Bundle Blueprint Card */}
        {PROPERTY_BUNDLES[selectedProperty] && (
          <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-soft/80 border border-line/80 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-line/70">
              <div>
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-green font-heading">
                  <span>{PROPERTY_BUNDLES[selectedProperty].icon}</span>
                  <span>{PROPERTY_BUNDLES[selectedProperty].type} Solution Stack</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-navy font-heading mt-1">
                  Architectural Engineering Blueprint
                </h3>
                <p className="text-xs sm:text-sm text-ink-mute mt-0.5">
                  Popular in: {PROPERTY_BUNDLES[selectedProperty].idealFor}
                </p>
              </div>

              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                  `Hello Homzcare, I am interested in the ${PROPERTY_BUNDLES[selectedProperty].type} technical solution package.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary !py-2.5 !px-5 text-xs sm:text-sm font-bold shrink-0 self-start md:self-center"
              >
                <FaWhatsapp className="h-4 w-4" />
                <span>Get Bundle Estimate</span>
              </a>
            </div>

            <p className="text-sm text-ink-soft font-sans mt-5 leading-relaxed">
              {PROPERTY_BUNDLES[selectedProperty].summary}
            </p>

            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {PROPERTY_BUNDLES[selectedProperty].recommendedServices.map((rec, rIdx) => (
                <div
                  key={rIdx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-line/60 text-xs sm:text-sm font-semibold text-navy"
                >
                  <HiOutlineCheckCircle className="h-4 w-4 text-green shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Direct Engineer Dispatch Banner */}
      <section className="mt-16 p-6 sm:p-8 rounded-3xl bg-navy text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 font-heading mb-1">
            Need a Bespoke Engineering Solution?
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-heading">
            Speak Directly with a Senior Dubai Technical Specialist
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 font-sans mt-1 max-w-xl">
            We provide complimentary on-site technical surveys across all Dubai communities. Get fixed, itemized quotes in writing before any work starts.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
          <Link
            href="/contact"
            className="btn btn-primary !py-3 !px-5 text-sm font-bold justify-center"
          >
            <span>Request Site Survey</span>
            <HiOutlineArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={`tel:${siteConfig.phone.primary}`}
            className="btn bg-white/10 text-white border border-white/20 hover:bg-white hover:text-navy !py-3 !px-5 text-sm font-bold justify-center"
          >
            <HiOutlinePhone className="h-4 w-4 text-green" />
            <span>{siteConfig.phone.primaryDisplay}</span>
          </a>
        </div>
      </section>
    </div>
  );
}

export default ServicesClient;
