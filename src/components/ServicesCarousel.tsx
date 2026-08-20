"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { services, type Service } from "@/lib/data";
import { iconByKey } from "@/components/icon-map";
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
    onSelect(emblaApi);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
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
      {/* Header with Kicker, Title & All Services Link */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="h-eyebrow mb-1">SMART HOME TECHNICAL SERVICES</h1>
          <h2 className="h-title">
            Our 7 Core Specialized Services
          </h2>
        </div>

        {/* All services Link */}
        <Link
          href="/services"
          className="text-sm font-bold text-navy hover:text-green inline-flex items-center gap-1.5 transition-colors"
        >
          <span>All services</span>
          <HiOutlineArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Carousel Track Container with Left & Right Side Arrows */}
      <div className="relative">
        {/* Left Arrow Button (Left of the first visible card) */}
        <button
          type="button"
          onClick={scrollPrev}
          disabled={prevBtnDisabled}
          aria-label="Previous services slide"
          className={`absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-md border border-line/60 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none ${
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
          className={`absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-md border border-line/60 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none ${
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
                  aria-selected={isSelected}
                  aria-label={`${s.shortName} service`}
                  onClick={() => handleCardClick(s, idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCardClick(s, idx);
                    }
                  }}
                  className={`group relative flex flex-col items-center justify-center text-center p-6 sm:p-7 rounded-2xl border-0 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none min-h-[210px] sm:min-h-[230px] ${
                    isSelected
                      ? "bg-white ring-2 ring-green shadow-[0_16px_36px_-6px_rgba(0,229,117,0.3)] -translate-y-1.5 z-10 cursor-pointer"
                      : "bg-transparent hover:bg-white hover:-translate-y-1.5 hover:shadow-[0_14px_32px_-6px_rgba(0,229,117,0.22)] hover:ring-2 hover:ring-green/50 cursor-pointer"
                  }`}
                >
                  {/* Soft Icon Badge */}
                  <div
                    className={`h-16 w-16 sm:h-18 sm:w-18 inline-flex items-center justify-center rounded-2xl text-3xl sm:text-4xl transition-all duration-200 mb-3.5 ${
                      isSelected
                        ? "bg-green text-white shadow-md scale-105"
                        : "bg-navy/5 text-navy group-hover:bg-green/10 group-hover:text-green-dark group-hover:scale-105"
                    }`}
                  >
                    {iconByKey(s.iconKey)}
                  </div>

                  {/* Centered Service Title */}
                  <h3
                    className={`text-[16px] sm:text-[18px] font-extrabold leading-snug transition-colors line-clamp-2 px-1 ${
                      isSelected ? "text-navy" : "text-ink group-hover:text-navy"
                    }`}
                  >
                    {s.shortName}
                  </h3>

                  {/* Bottom Interactive Link - Sitting tightly below the title */}
                  <div className="mt-2.5 flex justify-center">
                    {isSelected ? (
                      <Link
                        href={`/services/${s.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-green uppercase tracking-wider hover:underline"
                      >
                        <span>Explore service</span>
                        <HiOutlineArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <span className="text-xs font-semibold text-ink-mute group-hover:text-navy transition-colors">
                        View details
                      </span>
                    )}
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
