"use client";

import React from "react";
import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { AccordionGallery, type AccordionItem } from "@/components/AccordionGallery/AccordionGallery";

export const propertyMaintenanceItems: AccordionItem[] = [
  {
    image: "/services/handyman.jpg",
    label: "Handyman Services",
    description: "Need a quick fix? We take care of minor repairs, fittings, and installations around your home.",
    link: "/services/maintenance-support",
    alt: "Handyman services in Dubai",
  },
  {
    image: "/services/smart-home.jpg",
    label: "Smart Home Services",
    description: "Install & upgrade smart systems for lighting, security, climate, and full home automation.",
    link: "/services/home-automation",
    alt: "Smart home automation services in Dubai",
  },
  {
    image: "/services/painting.jpg",
    label: "Painting Services",
    description: "Refresh interiors and exteriors with professional painting and strict masking protection.",
    link: "/services/maintenance-support",
    alt: "Painting services in Dubai",
  },
  {
    image: "/services/ac.jpg",
    label: "Air Conditioning (AC) Services",
    description: "Install, repair, and maintain AC units to keep your home cool and comfortable year-round.",
    link: "/services/ac-energy-management",
    alt: "Air conditioning AC repair services in Dubai",
  },
  {
    image: "/services/plumbing.jpg",
    label: "Plumbing Services",
    description: "Whether it's a leak, a blockage, or a plumbing emergency, we've got you covered 24/7.",
    link: "/services/maintenance-support",
    alt: "Plumbing repair services in Dubai",
  },
  {
    image: "/services/water-tank.jpg",
    label: "Water Tank Cleaning",
    description: "Keep your water supply safe, sanitized, and clean with municipality-approved tank cleaning.",
    link: "/services/maintenance-support",
    alt: "Water tank cleaning services in Dubai",
  },
  {
    image: "/services/electrical.jpg",
    label: "Electrical Services",
    description: "From installations to emergency repairs, we handle all your electrical needs safely and efficiently.",
    link: "/services/maintenance-support",
    alt: "Electrical repair services in Dubai",
  },
  {
    image: "/services/home-improvements.jpg",
    label: "Home Improvements",
    description: "End-to-end home improvements: waterproofing, tiling, false ceilings, custom cabinets, and glass partitions.",
    link: "/services/maintenance-support",
    alt: "Home improvement and renovation services in Dubai",
  },
];

export function ServicesAccordionSection({ className = "" }: { className?: string }) {
  return (
    <section className={`section bg-white overflow-hidden ${className}`}>
      <div className="container-x">
        {/* Header with Kicker, Title, Subtext & Right Link */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="reveal h-eyebrow">WHAT WE DO</h1>
            <h2 className="reveal delay-100 h-title">Comprehensive Smart Home & Property Services</h2>
            <p className="reveal delay-200 text-ink-soft text-sm sm:text-base mt-2 max-w-2xl">
              Explore our complete range of specialized services across Dubai:
            </p>
          </div>
          <Link
            href="/services"
            className="reveal delay-100 inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-green transition-colors"
          >
            <span>View all services</span>
            <HiOutlineArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* The React Bits Accordion Gallery */}
        <div className="reveal delay-200">
          <AccordionGallery items={propertyMaintenanceItems} accentColor="#00E575" />
        </div>
      </div>
    </section>
  );
}

export default ServicesAccordionSection;
