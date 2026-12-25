"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { services, type Service } from "@/lib/data";

export const SERVICE_CARD_IMAGES: Record<string, string> = {
  "cctv-surveillance": "/generated/svc-cctv.jpg",
  "smart-lighting": "/generated/svc-smart-lighting.jpg",
  "access-control": "/generated/svc-access-control.jpg",
  "home-automation": "/generated/svc-home-automation.jpg",
  "ac-energy-management": "/generated/svc-ac.jpg",
  "audio-video-solutions": "/generated/svc-audio-video.jpg",
  "maintenance-support": "/why/emergency.jpg",
};
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineArrowRight,
} from "react-icons/hi2";

export interface ServicesCarouselProps {
  className?: string;
}

export function ServicesCarousel({ className = "" }: ServicesCarouselProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Default State: No card is highlighted/selected on page load
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [isGrabbing, setIsGrabbing] = useState(false);
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(false);

  // 2. Embla Carousel: 4 cards visible on desktop, non-looping with clean snapping
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    skipSnaps: false,
    dragFree: false,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setPrevBtnDisabled(!api.canScrollPrev());
    setNextBtnDisabled(!api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const frameId = requestAnimationFrame(() => onSelect(emblaApi));
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
    return () => {
      cancelAnimationFrame(frameId);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Click outside to deselect any active card
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSelectedSlug(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation support
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollNext();
      } else if (e.key === "Escape") {
        setSelectedSlug(null);
      }
    },
    [scrollPrev, scrollNext]
  );

  const handleCardClick = (s: Service, index: number) => {
    if (selectedSlug === s.slug) {
      // If already selected, clicking it again navigates to the page
      router.push(`/services/${s.slug}`);
    } else {
      // Select the card with persistent highlight
      setSelectedSlug(s.slug);
      if (emblaApi) {
        emblaApi.scrollTo(index);
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Our 7 Core Specialized Services Carousel"
    >
      {/* Header with Title & All Services Link */}
      <div className="reveal flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy tracking-tight">
            Our 7 Core Specialized Services
          </h2>
        </div>

        {/* All services Link */}
        <Link
          href="/services"
          className="group text-sm font-bold text-navy hover:text-green inline-flex items-center gap-1.5 transition-colors"
        >
          <span>All services</span>
          <HiOutlineArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Carousel Track Container with Left & Right Side Arrows */}
      <div className="reveal-scale delay-100 relative">
        {/* Left Arrow Button (Left of the first visible card) */}
        <button
          type="button"
          onClick={scrollPrev}
          disabled={prevBtnDisabled}
          aria-label="Previous services slide"
          className={`absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-md border border-line/60 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-blue focus-visible:outline-none ${
            prevBtnDisabled
              ? "opacity-0 pointer-events-none"
              : "hover:bg-navy hover:text-white hover:border-navy hover:shadow-lg hover:scale-105 cursor-pointer"
          }`}
        >
          <HiOutlineChevronLeft className="h-5 w-5 stroke-[2.5]" />
        </button>

        {/* Right Arrow Button (Right of the visible cards) */}
        <button
          type="button"
          onClick={scrollNext}
          disabled={nextBtnDisabled}
          aria-label="Next services slide"
          className={`absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-md border border-line/60 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-blue focus-visible:outline-none ${
            nextBtnDisabled
              ? "opacity-0 pointer-events-none"
              : "hover:bg-navy hover:text-white hover:border-navy hover:shadow-lg hover:scale-105 cursor-pointer"
          }`}
        >
          <HiOutlineChevronRight className="h-5 w-5 stroke-[2.5]" />
        </button>

        {/* Embla Carousel Viewport */}
        <div
          ref={emblaRef}
          onPointerDown={() => setIsGrabbing(true)}
          onPointerUp={() => setIsGrabbing(false)}
          onPointerLeave={() => setIsGrabbing(false)}
          className={`overflow-hidden py-4 px-1 -my-4 -mx-1 ${
            isGrabbing ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
        <div className="flex touch-pan-y -ml-5 sm:-ml-6">
          {services.map((s, idx) => {
            const isSelected = selectedSlug === s.slug;

            return (
              <div
                key={s.slug}
                className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_50%] lg:flex-[0_0_25%] pl-5 sm:pl-6"
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${s.shortName} service`}
                  onClick={() => handleCardClick(s, idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCardClick(s, idx);
                    }
                  }}
                  className={`group relative overflow-hidden flex flex-col items-center justify-end text-center p-6 rounded-2xl border-0 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-navy focus-visible:outline-none min-h-[210px] sm:min-h-[235px] bg-[#0D203F] ${
                    isSelected
                      ? "ring-2 ring-navy shadow-[0_18px_40px_-12px_rgba(16,37,77,0.4)] -translate-y-1 z-10 cursor-pointer"
                      : "hover:-translate-y-1 hover:shadow-[0_16px_36px_-12px_rgba(16,37,77,0.34)] cursor-pointer"
                  }`}
                >
                  {/* Full-Bleed Service Background Image */}
                  <Image
                    src={SERVICE_CARD_IMAGES[s.slug] ?? "/generated/hero-services.jpg"}
                    alt={`${s.shortName} for Dubai villas`}
                    fill
                    sizes="(max-width: 640px) 88vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Dark Navy Scrim for High Contrast Readability */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-colors duration-300 ${
                      isSelected
                        ? "bg-gradient-to-t from-[#091830]/92 via-[#091830]/55 to-[#091830]/25"
                        : "bg-gradient-to-t from-[#091830]/88 via-[#091830]/42 to-[#091830]/18 group-hover:from-[#091830]/92 group-hover:via-[#091830]/50"
                    }`}
                  />

                  {/* Foreground Content */}
                  <div className="relative z-10 flex flex-col items-center">
                    <h3 className="text-[17px] sm:text-[18px] font-extrabold leading-snug text-white line-clamp-2 px-1">
                      {s.shortName}
                    </h3>

                    <div className="mt-2 flex justify-center">
                      {isSelected ? (
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-400 uppercase tracking-wider hover:text-emerald-300"
                        >
                          <span>Explore service</span>
                          <HiOutlineArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <span className="text-xs font-semibold text-white/80 group-hover:text-white transition-colors">
                          View details
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </div>
  );
}

export default ServicesCarousel;
