"use client";

import React, { useState } from "react";
import Image from "next/image";

export interface PromiseItem {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const promises: PromiseItem[] = [
  {
    id: 1,
    title: "Reliability and On-Time Arrival",
    description:
      "Punctual scheduling windows backed by live WhatsApp and SMS technician tracking. Our mobile units arrive equipped to resolve issues on the initial visit.",
    image: "/why/reliability.jpg",
    alt: "Homzcare field technician arriving on time with calibrated equipment at a Dubai villa",
  },
  {
    id: 2,
    title: "Certified Engineering Standards",
    description:
      "Workmanship adhering strictly to Dubai Municipality, SIRA, and DEWA regulatory frameworks with surface protection across private villas.",
    image: "/why/quality.jpg",
    alt: "Certified electrical engineer inspecting wiring panel according to DEWA specifications",
  },
  {
    id: 3,
    title: "Transparent Written Pricing",
    description:
      "Fixed upfront itemized quotations detailing labor and hardware with zero hidden surcharges. No billable work starts without your explicit approval.",
    image: "/why/pricing.jpg",
    alt: "Homzcare transparent written estimate and itemized pricing breakdown",
  },
  {
    id: 4,
    title: "Workmanship Satisfaction Guarantee",
    description:
      "Comprehensive 14-day workmanship warranty with complimentary return visits. If a job does not perform as specified, we follow up at zero extra cost.",
    image: "/why/satisfaction.jpg",
    alt: "Homzcare quality assurance specialist conducting final walkthrough inspection",
  },
  {
    id: 5,
    title: "24/7 Priority Emergency Support",
    description:
      "Rapid 30 to 45 minute emergency dispatch staffed around the clock by licensed senior technicians for AC failures, electrical trips, and active leaks.",
    image: "/why/emergency.jpg",
    alt: "Homzcare 24/7 emergency response technician dispatched for critical repairs in Dubai",
  },
];

export function WhyHomzCare({ className = "" }: { className?: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeItem = promises[activeIdx];

  return (
    <section
      className={`py-12 sm:py-16 md:py-18 bg-[#EEF3F9] ${className}`}
      aria-labelledby="why-homzcare-heading"
    >
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Column: Heading + Interactive Frame */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h2
              id="why-homzcare-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy tracking-tight leading-[1.12]"
            >
              Why Homeowners Choose Homzcare
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-soft leading-relaxed max-w-md">
              Predictable, licensed HomeCare standards built for AC maintenance, villa cleaning, and smart home upgrades across Dubai.
            </p>

            {/* Clean Editorial Photo Frame reacting to active row */}
            <div className="mt-7 relative aspect-[4/3] w-full overflow-hidden bg-slate-200 shadow-[0_16px_40px_-22px_rgba(27,58,107,0.3)]">
              {promises.map((item, idx) => (
                <Image
                  key={item.id}
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className={`object-cover object-center transition-opacity duration-500 ease-out ${
                    idx === activeIdx ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1C38]/75 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm font-semibold tracking-tight">
                {activeItem.title}
              </div>
            </div>
          </div>

          {/* Right Open Editorial List (No Boxes, Hairline Rules Only) */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-navy/15 border-y border-navy/15 list-none p-0 m-0">
              {promises.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onFocus={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      aria-current={isActive ? "true" : undefined}
                      className="w-full text-left py-6 sm:py-7 grid grid-cols-[44px_1fr] sm:grid-cols-[56px_1fr] gap-4 items-baseline cursor-pointer transition-colors group"
                    >
                      <span
                        className={`font-heading text-lg sm:text-xl font-extrabold tabular-nums transition-colors ${
                          isActive ? "text-green" : "text-navy/45 group-hover:text-navy"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3
                          className={`text-lg sm:text-xl md:text-[22px] font-bold tracking-tight leading-snug transition-colors ${
                            isActive ? "text-navy" : "text-navy/75 group-hover:text-navy"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-[15px] text-ink-soft leading-relaxed max-w-xl">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyHomzCare;
