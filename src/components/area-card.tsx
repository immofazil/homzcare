import React from "react";
import Image from "next/image";

export interface AreaItemData {
  name: string;
  descriptor?: string;
  description: string;
  image: string;
  alt: string;
  icon?: React.ReactNode;
}

export interface AreaCardProps {
  area: AreaItemData;
}

export function AreaCard({ area }: AreaCardProps) {
  return (
    <article className="group relative h-full filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-[transform,filter] duration-300 ease-out hover:-translate-y-1.5 hover:drop-shadow-[0_14px_26px_rgba(16,37,77,0.12)]">
      {/* Outer border wrapper with chamfered top-left corner */}
      <div
        className="relative h-full bg-slate-200/90 p-[1px] transition-colors duration-300 group-hover:bg-slate-300"
        style={{ clipPath: "polygon(60px 0, 100% 0, 100% 100%, 0 100%, 0 60px)" }}
      >
        {/* Inner white card container with matching chamfer */}
        <div
          className="relative h-full bg-white flex flex-col overflow-hidden"
          style={{ clipPath: "polygon(59px 0, 100% 0, 100% 100%, 0 100%, 0 59px)" }}
        >
          {/* Top Image */}
          <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
            <Image
              src={area.image}
              alt={area.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-black/10 pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Card Content */}
          <div className="p-6 sm:p-7 flex-1">
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-navy mb-2">
              {area.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
              {area.description}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default AreaCard;
