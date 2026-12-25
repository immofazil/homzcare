import type { ServiceExecutionStep } from "./service-pages-data";

interface ServiceProcessFlowProps {
  steps: ServiceExecutionStep[];
}

// Four hand-drawn organic amoeba silhouettes traced to match the reference composition
// Drawn in the 1080 x 590 master canvas coordinate system so connectors lock precisely onto borders
const MASTER_BLOBS = [
  {
    // Step 1 — Top-Left
    d: "M 42 150 C 16 112, 22 52, 86 30 C 148 8, 232 10, 294 34 C 344 54, 378 92, 368 136 C 358 184, 336 218, 286 232 C 232 246, 178 242, 122 252 C 74 260, 22 222, 24 182 C 25 168, 34 158, 42 150 Z",
    outline:
      "M 28 112 C 36 56, 98 20, 178 18 C 266 16, 348 36, 372 88 M 342 184 C 304 236, 228 244, 152 254 C 82 262, 38 248, 22 206",
    fill: "#EAEFF5",
    stroke: "#B7C6D9",
    // Text safe box in % of 1080x590
    box: { left: "5.2%", top: "9.5%", width: "26.2%", height: "28.5%" },
  },
  {
    // Step 2 — Bottom-Left
    d: "M 204 426 C 188 386, 206 322, 266 308 C 318 296, 362 316, 404 300 C 446 284, 514 294, 530 350 C 546 408, 520 472, 486 508 C 448 548, 412 562, 364 560 C 312 558, 250 564, 218 524 C 194 494, 216 456, 204 426 Z",
    outline:
      "M 204 366 C 224 318, 286 296, 358 302 M 528 364 C 544 432, 502 512, 444 548 C 384 576, 288 570, 226 534 C 192 508, 186 462, 198 422",
    fill: "#EAEFF5",
    stroke: "#B7C6D9",
    box: { left: "21.8%", top: "58.0%", width: "25.4%", height: "28.5%" },
  },
  {
    // Step 3 — Top-Right
    d: "M 556 172 C 538 124, 566 64, 636 46 C 704 28, 796 24, 868 44 C 934 62, 976 112, 964 170 C 952 228, 902 266, 824 268 C 756 270, 696 290, 632 268 C 584 252, 570 208, 556 172 Z",
    outline:
      "M 608 42 C 686 18, 804 16, 892 42 C 948 60, 976 106, 970 156 M 562 204 C 578 262, 646 286, 728 282",
    fill: "#E5EEF8",
    stroke: "#A9C0DA",
    box: { left: "55.2%", top: "11.5%", width: "30.8%", height: "27.5%" },
  },
  {
    // Step 4 — Bottom-Right
    d: "M 672 442 C 652 384, 678 326, 744 316 C 808 306, 882 308, 938 338 C 992 366, 1006 436, 978 492 C 950 548, 884 568, 816 566 C 756 564, 702 560, 678 518 C 662 490, 682 468, 672 442 Z",
    outline:
      "M 706 320 C 782 296, 884 298, 948 332 C 998 360, 1012 420, 994 476 M 884 564 C 814 580, 724 574, 684 532 C 660 506, 654 468, 666 434",
    fill: "#E5EEF8",
    stroke: "#A9C0DA",
    box: { left: "65.5%", top: "59.0%", width: "23.5%", height: "28.5%" },
  },
];

const MOBILE_RADIUS = [
  "rounded-[38px_52px_34px_46px]",
  "rounded-[46px_32px_50px_36px]",
  "rounded-[34px_46px_38px_52px]",
  "rounded-[48px_36px_42px_30px]",
];

export function ServiceProcessFlow({ steps }: ServiceProcessFlowProps) {
  const items = steps.slice(0, 4);

  return (
    <div className="relative">
      {/* Desktop Exact Reference Organic S-Flow (pure white background, zero flowers) */}
      <div className="relative hidden lg:block w-full max-w-[1080px] mx-auto aspect-[1080/590] bg-white">
        <svg
          viewBox="0 0 1080 590"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* Subtle decorative organic pebbles in open whitespace (no flowers) */}
          <path
            d="M 380 232 C 412 204, 464 218, 462 254 C 460 282, 422 292, 396 276 C 378 264, 368 242, 380 232 Z"
            fill="#F1F5F9"
          />
          <ellipse cx="566" cy="340" rx="11" ry="15" transform="rotate(-18 566 340)" fill="#EDF2F7" />
          <circle cx="944" cy="240" r="8" fill="#E9F0F8" />

          {/* Main organic blobs + delicate offset outer contour arcs */}
          {MASTER_BLOBS.map((blob, idx) => (
            <g key={idx}>
              <path
                d={blob.outline}
                stroke={blob.stroke}
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <path d={blob.d} fill={blob.fill} />
            </g>
          ))}

          {/* Connector 1 -> 2: solid dot on Blob 1 upper-right edge -> S-curve -> arrowhead into Blob 2 left edge */}
          <circle cx="358" cy="112" r="4.5" fill="#70849E" />
          <path
            d="M 358 112 C 446 112, 456 226, 336 250 C 176 282, 108 358, 198 398"
            stroke="#70849E"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 190 390 L 200 399 L 187 402"
            stroke="#70849E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Connector 2 -> 3: leaves Blob 2 lower-right edge -> S-curve through center channel -> arrowhead into Blob 3 left edge */}
          <path
            d="M 492 486 C 562 478, 562 394, 524 316 C 492 250, 490 172, 550 172"
            stroke="#70849E"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 541 166 L 552 172 L 541 178"
            stroke="#70849E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Connector 3 -> 4: leaves Blob 3 right edge -> wide S-curve down gap -> solid dot on Blob 4 left edge */}
          <path
            d="M 962 172 C 1028 190, 992 292, 816 310 C 668 326, 584 398, 666 446"
            stroke="#5D80A8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="668" cy="447" r="4.5" fill="#5D80A8" />
        </svg>

        {/* Crisp HTML Copy Strictly Positioned Inside Each Blob's Safe Box */}
        <ol className="relative z-10 h-full w-full list-none p-0 m-0">
          {items.map((step, idx) => {
            const blob = MASTER_BLOBS[idx];
            if (!blob) return null;
            return (
              <li
                key={step.step}
                className="absolute flex flex-col justify-center"
                style={{
                  left: blob.box.left,
                  top: blob.box.top,
                  width: blob.box.width,
                  height: blob.box.height,
                }}
              >
                <h3 className="font-heading text-[18px] xl:text-[19px] font-bold text-[#10254D] leading-[1.2] tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-[12px] xl:text-[12.5px] text-[#334155] leading-[1.52]">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile & Tablet Clean Stacked / 2-Column Reflow */}
      <ol className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-0 sm:gap-6 list-none p-0 m-0">
        {items.map((step, idx) => (
          <li key={step.step} className="reveal">
            <div
              className={`relative sm:h-full border border-[#B7C6D9]/80 ${MOBILE_RADIUS[idx % 4]} px-7 py-7`}
              style={{ backgroundColor: MASTER_BLOBS[idx % 4].fill }}
            >
              <h3 className="font-heading text-lg font-bold text-[#10254D] leading-snug">
                {step.title}
              </h3>
              <p className="mt-2 font-sans text-sm text-[#334155] leading-[1.6]">
                {step.description}
              </p>
            </div>
            {/* Phone connector, matching the desktop S-flow arrows */}
            {idx < items.length - 1 && (
              <svg
                viewBox="0 0 80 48"
                fill="none"
                className={`sm:hidden block mx-auto h-12 w-20 ${idx % 2 ? "-scale-x-100" : ""}`}
                aria-hidden="true"
              >
                <circle cx="24" cy="5" r="4" fill="#70849E" />
                <path
                  d="M 24 5 C 24 28, 56 18, 56 43 M 49 36 L 56 44 L 63 36"
                  stroke="#70849E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
