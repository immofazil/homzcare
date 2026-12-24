import React from "react";
import Image from "next/image";

export interface AreaItemData {
  name: string;
  descriptor?: string;
  description?: string;
  image: string;
  alt: string;
  icon?: React.ReactNode;
}

export interface AreaCardProps {
  area: AreaItemData;
}

export function AreaCard({ area }: AreaCardProps) {
  return (
    <article className="group relative h-full filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-[transform,filter] duration-300 ease-out hover:-translate-y-1 hover:drop-shadow-[0_12px_22px_rgba(16,37,77,0.12)]">
      {/* Outer border wrapper with compact chamfered top-left corner */}
      <div
        className="relative h-full bg-slate-200/90 p-[1px] transition-colors duration-300 group-hover:bg-slate-300"
        style={{ clipPath: "polygon(34px 0, 100% 0, 100% 100%, 0 100%, 0 34px)" }}
      >
        {/* Inner white card container with matching chamfer */}
        <div
          className="relative h-full bg-white flex flex-col overflow-hidden"
          style={{ clipPath: "polygon(33px 0, 100% 0, 100% 100%, 0 100%, 0 33px)" }}
        >
          {/* Top Image */}
          <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
            <Image
              src={area.image}
              alt={area.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-black/10 pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Card Title Only (Compact 4-column layout) */}
          <div className="px-4 py-4 sm:px-5 sm:py-4 flex-1 flex items-center">
            <h3 className="text-base sm:text-[17px] font-bold font-heading text-navy leading-snug">
              {area.name}
            </h3>
          </div>
        </div>
      </div>
    </article>
  );
}

export default AreaCard;
