"use client";

import React from "react";
import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { AccordionGallery, type AccordionItem } from "@/components/AccordionGallery/AccordionGallery";

export const propertyMaintenanceItems: AccordionItem[] = [
  {
    image: "/services/handyman.jpg",
    label: "Handyman Services",
    link: "/services/maintenance-support",
    alt: "Handyman services in Dubai",
  },
  {
    image: "/services/smart-home.jpg",
    label: "Smart Home Services",
    link: "/services/home-automation",
    alt: "Smart home automation services in Dubai",
  },
  {
    image: "/services/painting.jpg",
    label: "Painting Services",
    link: "/services/maintenance-support",
    alt: "Painting services in Dubai",
  },
  {
    image: "/services/ac.jpg",
    label: "Air Conditioning (AC) Services",
    link: "/services/ac-energy-management",
    alt: "Air conditioning AC repair services in Dubai",
  },
  {
    image: "/services/plumbing.jpg",
    label: "Plumbing Services",
    link: "/services/maintenance-support",
    alt: "Plumbing repair services in Dubai",
  },
  {
    image: "/services/water-tank.jpg",
    label: "Water Tank Cleaning",
    link: "/services/maintenance-support",
    alt: "Water tank cleaning services in Dubai",
  },
  {
    image: "/services/electrical.jpg",
    label: "Electrical Services",
    link: "/services/maintenance-support",
    alt: "Electrical repair services in Dubai",
  },
  {
    image: "/services/home-improvements.jpg",
    label: "Home Improvements",
    link: "/services/maintenance-support",
    alt: "Home improvement and renovation services in Dubai",
  },
];

export function ServicesAccordionSection({ className = "" }: { className?: string }) {
  return (
    <section className={`py-10 sm:py-12 md:py-14 bg-white overflow-hidden ${className}`}>
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="reveal text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy tracking-tight">
              Comprehensive Smart Home and Property Services
            </h2>
            <p className="reveal delay-100 text-ink-soft text-sm sm:text-base mt-2 max-w-2xl">
              Explore our specialized AC maintenance, cleaning, electrical, plumbing, and smart home services across Dubai.
            </p>
          </div>
          <Link
            href="/services"
            className="reveal delay-100 inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-green transition-colors"
          >
            <span>View all services</span>
            <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* The Accordion Gallery */}
        <div className="reveal delay-200">
          <AccordionGallery items={propertyMaintenanceItems} accentColor="#2BA84A" />
        </div>
      </div>
    </section>
  );
}

export default ServicesAccordionSection;
