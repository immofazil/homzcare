import React from "react";

interface VisitStep {
  num: string;
  title: string;
  detail: string;
}

const visitSteps: VisitStep[] = [
  {
    num: "01",
    title: "Send a photo or call",
    detail:
      "Share a photo on WhatsApp or call our Dubai desk. We lock in an arrival window and message you before the van pulls up.",
  },
  {
    num: "02",
    title: "Written price on site",
    detail:
      "Our technician inspects the fault at your villa and writes down exact labor and parts costs in AED before touching any tools.",
  },
  {
    num: "03",
    title: "Covered floors, clean finish",
    detail:
      "DEWA and SIRA licensed crew protect your floors and furniture first, finish the job, and clear every tool before handover.",
  },
  {
    num: "04",
    title: "Joint test and warranty",
    detail:
      "Test the cooling, wiring, cameras, or cleaning with our lead technician. Return visits are free for 14 days if anything needs adjusting.",
  },
];

export function HowItWorksSteps() {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 list-none p-0 m-0">
      {visitSteps.map((step) => (
        <li
          key={step.num}
          className="flex flex-col items-start border-t border-white/20 pt-6"
        >
          <span className="font-plex text-sm font-medium text-emerald-400 tabular-nums leading-none mb-3">
            {step.num}
          </span>
          <h3 className="text-[18px] font-semibold text-white leading-snug tracking-normal">
            {step.title}
          </h3>
          <p className="mt-2 font-plex text-[15px] font-normal text-white/75 leading-[1.6] max-w-[34ch] text-pretty">
            {step.detail}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default HowItWorksSteps;
