"use client";

import React, { useState } from "react";
import { HiPlus, HiMinus } from "react-icons/hi2";

export interface FaqItem {
  q: string;
  a: string;
}

export function ServiceFaqAccordion({
  faqs,
  accent = "#0284C7",
}: {
  faqs: FaqItem[];
  accent?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3.5 max-w-4xl mx-auto">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.q}
            className={`transition-all duration-200 border rounded-xl overflow-hidden bg-white ${
              isOpen
                ? "border-slate-300 shadow-sm"
                : "border-slate-200/80 hover:border-slate-300 shadow-2xs"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="w-full py-4.5 px-5 sm:px-6 flex items-center justify-between text-left gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-400"
            >
              <span className="text-base sm:text-lg font-bold font-google-sans text-navy tracking-tight">
                {faq.q}
              </span>
              <span
                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border transition-transform duration-200"
                style={{
                  backgroundColor: isOpen ? `${accent}15` : "#F8FAFC",
                  borderColor: isOpen ? `${accent}40` : "#E2E8F0",
                  color: isOpen ? accent : "#64748B",
                }}
              >
                {isOpen ? <HiMinus className="w-4 h-4" /> : <HiPlus className="w-4 h-4" />}
              </span>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-1 text-slate-600 font-montserrat text-sm sm:text-base leading-relaxed border-t border-slate-100">
                <p>{faq.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default ServiceFaqAccordion;
