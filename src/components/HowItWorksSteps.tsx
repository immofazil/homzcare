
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
    title: "Clean, covered work",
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
  const delays = ["delay-75", "delay-150", "delay-200", "delay-300"];

  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 list-none p-0 m-0">
      {visitSteps.map((step, idx) => (
        <li
          key={step.num}
          className={`reveal ${delays[idx] ?? ""} group flex flex-col items-start ${
            idx % 2 === 1 ? "max-sm:items-end max-sm:text-right" : ""
          }`}
        >
          {/* Crisp Hexagonal Numeral Badge */}
          <div className="relative h-20 w-[72px] mb-5 flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-1">
            <svg
              viewBox="0 0 72 80"
              className="absolute inset-0 h-full w-full drop-shadow-sm"
              aria-hidden="true"
            >
              <polygon
                points="36,2 70,21 70,59 36,78 2,59 2,21"
                fill="#10254D"
              />
            </svg>
            <span className="relative z-10 font-heading text-[26px] font-extrabold text-white tabular-nums leading-none tracking-tight">
              {step.num}
            </span>
          </div>

          <h3 className="text-[20px] sm:text-[21px] font-semibold text-[#10254D] leading-snug tracking-normal">
            {step.title}
          </h3>
          <p className="mt-2.5 font-raleway text-[16px] font-normal text-[#1E293B] leading-[1.62] max-w-[34ch] text-pretty">
            {step.detail}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default HowItWorksSteps;
