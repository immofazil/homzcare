import React from "react";
import Image from "next/image";

interface BlogHeroProps {
  title?: string;
  subtitle?: string;
}

export function BlogHero({
  title = "Insights for modern Dubai villa care",
  subtitle = "Explore guides, technical checklists, and updates designed to help Dubai homeowners manage comfort, security, and maintenance with clarity and confidence.",
}: BlogHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white py-14 sm:py-18 lg:py-22 min-h-[290px] sm:min-h-[340px] flex items-center">
      {/* Background Image with Dark Navy Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/generated/hero-blog.jpg"
          alt="Luxury modern Dubai villa at twilight serviced by Homzcare"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.03]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0C1F3E]/82 via-[#10254D]/80 to-[#091832]/92"
          aria-hidden="true"
        />
      </div>

      {/* Centered Hero Content */}
      <div className="relative z-10 container-x text-center max-w-3xl mx-auto">
        <h1 className="hero-reveal text-4xl sm:text-5xl md:text-[54px] font-bold font-heading text-white tracking-tight leading-tight text-balance">
          {title}
        </h1>

        <p className="hero-reveal anim-delay-150 mt-4 text-base sm:text-lg text-slate-100/95 font-sans leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
