import React from "react";
import Image from "next/image";

interface BlogHeroProps {
  title?: string;
  subtitle?: string;
  bgImageUrl?: string;
  bgImageAlt?: string;
  fontStyle?: "serif" | "modern";
}

export function BlogHero({
  title = "Blog",
  subtitle = "Practical blueprints for AC maintenance, residential deep cleaning, smart home automation, and villa care across Palm Jumeirah, Dubai Springs, and Dubai.",
  bgImageUrl = "/blog-hero.jpg",
  bgImageAlt = "Luxury modern Dubai villa at twilight with warm smart lighting and reflection pool",
  fontStyle = "serif",
}: BlogHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#07152B] text-white py-12 sm:py-16 lg:py-20 min-h-[320px] sm:min-h-[360px] flex items-center">
      {/* High-Resolution Background Image with Cinematic Twilight Lighting */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImageUrl}
          alt={bgImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Directional gradient overlay: Deep contrast on left for typography, transparent on right to reveal glowing villa */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061224]/96 via-[#0A1E3A]/82 to-[#0E274D]/35"
          aria-hidden="true"
        />
        {/* Subtle vertical vignette */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#061224]/70"
          aria-hidden="true"
        />
      </div>

      {/* Hero Content (Clean Center-Left Alignment) */}
      <div className="relative z-10 container-x">
        <div className="max-w-3xl">
          {/* Bespoke Editorial Title (H1) */}
          <h1
            className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1.05] tracking-tight mb-4 drop-shadow-md ${
              fontStyle === "serif"
                ? "font-serif italic font-bold"
                : "font-outfit font-black tracking-[-0.03em]"
            }`}
          >
            {title}
          </h1>

          {/* Catchy Editorial Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-200/95 font-sans font-normal leading-relaxed max-w-2xl drop-shadow-xs">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
