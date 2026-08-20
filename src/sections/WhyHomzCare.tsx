import React from "react";
import Image from "next/image";
import {
  HiOutlineClock,
  HiOutlineShieldCheck,
  HiOutlineReceiptPercent,
  HiOutlineCheckBadge,
  HiOutlinePhoneArrowUpRight,
} from "react-icons/hi2";

export interface PromisePoint {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: React.ReactNode;
}

export const promisePoints: PromisePoint[] = [
  {
    id: 1,
    title: "Reliability & On Time",
    description:
      "We respect your time and keep things simple by arriving when we say we will. You get clear scheduling and timely updates so you are never left guessing. Our team comes prepared to handle the job efficiently on the first visit. The goal is smooth service with minimal disruption to your day.",
    image: "/why/reliability.jpg",
    alt: "Reliable technician arriving on time in Dubai",
    icon: <HiOutlineClock className="h-6 w-6 text-green" />,
  },
  {
    id: 2,
    title: "Quality Work",
    description:
      "Every job is done by skilled technicians who follow proper methods, tools, and safety standards. We focus on clean finishing and long lasting results, not quick temporary fixes. From small repairs to larger installations, we pay attention to the details that matter. You can expect workmanship you can feel confident about.",
    image: "/why/quality.jpg",
    alt: "Skilled technician delivering quality smart home results",
    icon: <HiOutlineShieldCheck className="h-6 w-6 text-green" />,
  },
  {
    id: 3,
    title: "Transparent Pricing",
    description:
      "We believe pricing should be straightforward and easy to understand. Before we start, we explain the work and provide clear estimates with no hidden charges. If anything changes, we discuss it with you first. That way, you stay in control of your budget from start to finish.",
    image: "/why/pricing.jpg",
    alt: "Transparent written estimates and pricing with no hidden fees",
    icon: <HiOutlineReceiptPercent className="h-6 w-6 text-green" />,
  },
  {
    id: 4,
    title: "Satisfaction Guaranteed",
    description:
      "We stand behind our service and want you to be genuinely happy with the outcome. If something is not right, we take it seriously and work to correct it promptly. Our team follows through until the result meets the expected standard. It is a commitment to accountability and peace of mind.",
    image: "/why/satisfaction.jpg",
    alt: "100% satisfaction guaranteed for home maintenance in Dubai",
    icon: <HiOutlineCheckBadge className="h-6 w-6 text-green" />,
  },
  {
    id: 5,
    title: "24/7 Emergency Support",
    description:
      "Problems do not always happen during business hours, so we are available when it matters most. Whether it is an urgent electrical issue, plumbing leak, or AC problem, you can reach us quickly. We respond fast and prioritize critical situations to reduce damage and stress. You will have reliable support even at inconvenient times.",
    image: "/why/emergency.jpg",
    alt: "24/7 emergency technical dispatch support across Dubai",
    icon: <HiOutlinePhoneArrowUpRight className="h-6 w-6 text-green" />,
  },
];

export function WhyHomzCare({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full ${className}`}>
      {/* Top Header Section */}
      <section className="section bg-white pb-6 md:pb-10" aria-labelledby="why-homzcare-heading">
        <div className="container-x">
          <div className="max-w-3xl mx-auto text-center">
            <h1
              id="why-homzcare-heading"
              className="reveal text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight font-['Josefin_Sans',sans-serif] uppercase mb-4 text-navy"
            >
              WHY <span className="text-green">HOMZCARE</span>
            </h1>
            <h2 className="reveal delay-100 text-xl sm:text-2xl md:text-3xl font-extrabold text-navy tracking-tight font-['Josefin_Sans',sans-serif]">
              Dubai homes deserve a real technical team
            </h2>
            <p className="reveal delay-200 text-base sm:text-lg text-ink-soft mt-5 leading-relaxed font-['Montserrat',sans-serif] font-normal">
              At Homzcare, we simplify home improvements and maintenance with expert services in
              AC, plumbing, electrical repairs, painting, water tank cleaning, and more. Our reliable
              team ensures your home stays safe, comfortable, and well-maintained. Whether it’s a
              quick fix or a customized maintenance package, we’ve got you covered.
            </p>

            {/* Subheading Divider: Our Promise */}
            <div className="reveal delay-300 mt-10 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-line" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-green font-['Josefin_Sans',sans-serif]">
                Our Promise
              </span>
              <span className="h-px w-12 bg-line" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* 5 Distinct Full-Width Horizontal Promise Sections */}
      {promisePoints.map((point, index) => {
        // Even index (0, 2, 4) -> Promise 01, Promise 03, Promise 05: FULL WIDTH GRAY SECTION
        // Odd index (1, 3) -> Promise 02, Promise 04: FULL WIDTH WHITE SECTION
        const isImageLeft = index % 2 !== 0;
        const isGrayBg = index % 2 === 0;

        return (
          <section
            key={point.id}
            className={`py-14 sm:py-16 md:py-20 w-full overflow-hidden ${
              isGrayBg
                ? "bg-soft border-y border-line/70"
                : "bg-white"
            }`}
          >
            <div className="container-x">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
                {/* Text Column */}
                <div
                  className={`flex flex-col justify-center lg:col-span-6 ${
                    isImageLeft
                      ? "lg:order-2 reveal-right delay-100"
                      : "lg:order-1 reveal-left"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-navy shadow-xs border border-line/60 ${
                      isGrayBg ? "bg-white" : "bg-soft"
                    }`}>
                      {point.icon}
                    </span>
                    <span className="text-xs font-extrabold text-ink-mute uppercase tracking-wider font-['Josefin_Sans',sans-serif]">
                      Promise 0{point.id}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy tracking-tight font-['Josefin_Sans',sans-serif]">
                    {point.title}
                  </h3>

                  <p className="text-base sm:text-lg text-ink-soft mt-3 leading-relaxed max-w-lg font-['Montserrat',sans-serif] font-normal">
                    {point.description}
                  </p>
                </div>

                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    isImageLeft
                      ? "lg:order-1 reveal-left"
                      : "lg:order-2 reveal-right delay-100"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-lg transition-shadow duration-300 border border-line/40">
                    <Image
                      src={point.image}
                      alt={point.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default WhyHomzCare;
