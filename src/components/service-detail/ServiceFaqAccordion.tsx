"use client";

import { useState } from "react";
import { HiOutlineChevronDown } from "react-icons/hi2";

export interface ServiceFaqItem {
  q: string;
  a: string;
}

interface ServiceFaqAccordionProps {
  items: ServiceFaqItem[];
  idPrefix?: string;
}

export function ServiceFaqAccordion({
  items,
  idPrefix = "service-faq",
}: ServiceFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="divide-y divide-slate-300/75 border-y border-slate-300/75">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${idPrefix}-panel-${idx}`;
        const buttonId = `${idPrefix}-trigger-${idx}`;

        return (
          <div key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(idx)}
                className="group flex min-h-[52px] w-full items-center justify-between gap-6 py-5 text-left text-base sm:text-[17px] font-bold font-heading text-[#10254D] hover:text-[#1F7A35] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-2 rounded-xs"
              >
                <span className="leading-snug">{item.q}</span>
                <HiOutlineChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-[#10254D] group-hover:text-[#1F7A35] transition-transform duration-200 motion-reduce:transition-none ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#334155] font-sans">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
