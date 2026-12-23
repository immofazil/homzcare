const CORE_VALUES = [
  "Licensed & Compliant",
  "Written Transparency",
  "24/7 Rapid Care",
];

export function IdentityVisionValues() {
  return (
    <section
      aria-label="Our Identity, Vision and Values"
      className="relative overflow-hidden"
    >
      {/* Clean Two-Tone Ice Blue Split Backdrop */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[57%] bg-[#E8F2FC]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[43%] bg-[#D4E6FA]" />

      <div className="relative z-10 container-x pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-14">
        {/* Big Editorial Heading */}
        <div className="reveal text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-bitter text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#10254D] leading-[1.08] tracking-tight">
            Our Identity,
            <br />
            Vision and Values
          </h2>
        </div>

        {/* Overlapping Architectural Stack */}
        <div className="max-w-[960px] mx-auto">
          {/* Static Deep Navy Values Strip (No selection box, no dynamic text, no icons) */}
          <div className="reveal-scale delay-100 relative z-20 mx-auto max-w-[820px] bg-[#10254D] text-white rounded-[22px] shadow-[0_22px_50px_-20px_rgba(16,37,77,0.4)] px-6 sm:px-10 py-7 sm:py-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-5 gap-x-6 items-center text-center">
              {CORE_VALUES.map((label) => (
                <div key={label} className="px-2">
                  <span className="font-bubblegum-sans text-lg sm:text-[1.25rem] font-normal text-white leading-snug tracking-normal">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bridging Crisp White Vision & Mission Card */}
          <div className="reveal delay-150 relative z-10 -mt-10 sm:-mt-12 bg-white rounded-[26px] shadow-[0_26px_65px_-28px_rgba(16,37,77,0.2)] pt-20 sm:pt-24 pb-12 sm:pb-16 px-7 sm:px-12 lg:px-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
              <div>
                <h3 className="font-bitter text-3xl sm:text-[2.15rem] font-bold text-[#10254D] tracking-tight mb-4">
                  Vision
                </h3>
                <p className="font-raleway text-base sm:text-lg lg:text-[19px] font-normal text-[#223656] leading-[1.72]">
                  To be Dubai&apos;s most trusted technical services partner for private villas,
                  creating cooler, healthier, and smarter homes built on lasting engineering
                  reliability.
                </p>
              </div>

              <div>
                <h3 className="font-bitter text-3xl sm:text-[2.15rem] font-bold text-[#10254D] tracking-tight mb-4">
                  Mission
                </h3>
                <p className="font-raleway text-base sm:text-lg lg:text-[19px] font-normal text-[#223656] leading-[1.72]">
                  To deliver DED-licensed AC maintenance, villa deep cleaning, smart home
                  automation, and SIRA-aligned security with written transparency, guaranteed
                  arrival windows, and clean handovers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
