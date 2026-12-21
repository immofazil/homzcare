import React from "react";

interface MosaicHeroImageProps {
  src: string;
  alt: string;
  slug: string;
}

export function MosaicHeroImage({ src, alt, slug }: MosaicHeroImageProps) {
  const clipId = `mosaic-clip-${slug}`;

  return (
    <div className="relative w-full max-w-[560px] mx-auto select-none">
      <svg
        viewBox="0 0 555 500"
        className="w-full h-auto drop-shadow-[0_25px_40px_rgba(0,0,0,0.6)]"
        aria-label={alt}
        role="img"
      >
        <defs>
          <clipPath id={clipId}>
            {/* Row 1: Left (105..318) and Right (330..542) */}
            <rect x="105" y="16" width="213" height="146" rx="26" />
            <rect x="330" y="16" width="212" height="146" rx="26" />

            {/* Row 2: Left (0..287) and Right (300..542) */}
            <rect x="0" y="177" width="287" height="146" rx="26" />
            <rect x="300" y="177" width="242" height="146" rx="26" />

            {/* Row 3: Left (34..246) and Right (258..542) */}
            <rect x="34" y="338" width="212" height="146" rx="26" />
            <rect x="258" y="338" width="284" height="146" rx="26" />
          </clipPath>
        </defs>

        {/* The continuous photo sliced across all 6 tiles */}
        <image
          href={src}
          x="0"
          y="0"
          width="555"
          height="500"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />

        {/* Subtle architectural hairline borders around each tile */}
        <g fill="none" stroke="rgba(255, 255, 255, 0.18)" strokeWidth="1.5">
          <rect x="105" y="16" width="213" height="146" rx="26" />
          <rect x="330" y="16" width="212" height="146" rx="26" />
          <rect x="0" y="177" width="287" height="146" rx="26" />
          <rect x="300" y="177" width="242" height="146" rx="26" />
          <rect x="34" y="338" width="212" height="146" rx="26" />
          <rect x="258" y="338" width="284" height="146" rx="26" />
        </g>
      </svg>

    </div>
  );
}
