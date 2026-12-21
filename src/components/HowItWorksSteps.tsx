import React from "react";

interface StepItem {
  number: string;
  title: string;
  desc: string;
}

const steps: StepItem[] = [
  {
    number: "1",
    title: "Tell us what you need",
    desc: "Message us on WhatsApp or call our dispatch desk directly.",
  },
  {
    number: "2",
    title: "We diagnose and quote",
    desc: "Get a fixed written price before any work begins.",
  },
  {
    number: "3",
    title: "We execute cleanly",
    desc: "Licensed technicians finish the job with zero mess left behind.",
  },
  {
    number: "4",
    title: "Sign-off and warranty",
    desc: "Final walkthrough backed by our 14-day workmanship guarantee.",
  },
];

export function HowItWorksSteps() {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 list-none p-0 m-0">
      {steps.map((step) => (
        <li key={step.number} className="flex flex-col items-start">
          <span
            className="font-heading text-4xl sm:text-5xl font-black text-green leading-none tracking-tight tabular-nums"
            aria-hidden="true"
          >
            {step.number}
          </span>
          <h3 className="mt-3 text-lg sm:text-[19px] font-bold text-navy leading-snug tracking-tight">
            {step.title}
          </h3>
          <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">
            {step.desc}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default HowItWorksSteps;
