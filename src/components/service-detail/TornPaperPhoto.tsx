import Image, { type StaticImageData } from "next/image";

interface TornPaperPhotoProps {
  src: string | StaticImageData;
  alt: string;
  sizes?: string;
}

// Jagged deckled torn-paper polygon matching the editorial collage reference
const TORN_OUTER_CLIP =
  "polygon(1.2% 2.5%, 4.5% 1.4%, 8.2% 2.8%, 12.5% 1.2%, 17% 2.4%, 21.5% 1.5%, 26% 2.6%, 31% 1.1%, 36% 2.3%, 41% 1.4%, 46.5% 2.5%, 51.5% 1.2%, 56.5% 2.4%, 62% 1.3%, 67.5% 2.5%, 72.5% 1.4%, 78% 2.6%, 83.5% 1.3%, 88.5% 2.4%, 93.5% 1.5%, 97.8% 2.6%, 98.8% 7.5%, 97.6% 13%, 98.9% 19%, 97.8% 25.5%, 99% 32%, 97.7% 39%, 98.8% 46%, 97.6% 53%, 98.9% 60%, 97.8% 67.5%, 98.9% 75%, 97.7% 82.5%, 98.8% 90%, 97.6% 97.4%, 93% 98.6%, 88% 97.3%, 82.5% 98.7%, 77% 97.5%, 71.5% 98.6%, 66% 97.4%, 60.5% 98.7%, 55% 97.5%, 49.5% 98.8%, 44% 97.4%, 38.5% 98.6%, 33% 97.5%, 27.5% 98.7%, 22% 97.4%, 16.5% 98.6%, 11% 97.5%, 6% 98.7%, 1.8% 97.4%, 1.1% 90.5%, 2.2% 83.5%, 1% 76%, 2.1% 69%, 1.1% 61.5%, 2.2% 54.5%, 1% 47%, 2.2% 39.5%, 1.1% 32%, 2.1% 24.5%, 1% 17%, 2.1% 9.5%)";

const TORN_SCRAP_CLIP =
  "polygon(0% 3%, 8% 1%, 17% 3.5%, 27% 1.2%, 38% 3%, 49% 1.5%, 61% 3.2%, 72% 1%, 84% 3%, 95% 1.5%, 100% 3%, 98.5% 18%, 100% 34%, 98.2% 51%, 100% 68%, 98.5% 85%, 100% 97%, 88% 99%, 76% 97%, 63% 99%, 50% 97.2%, 37% 99%, 24% 97%, 11% 99%, 0% 97%, 1.5% 82%, 0% 65%, 1.8% 48%, 0% 31%, 1.5% 15%)";

export function TornPaperPhoto({
  src,
  alt,
  sizes = "(max-width: 1024px) 92vw, 560px",
}: TornPaperPhotoProps) {
  return (
    <div className="relative mx-auto w-full max-w-[540px] px-4 py-5 sm:px-6 sm:py-6">
      {/* Top-Right Offset Torn Kraft Paper Backing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[52%] w-[48%] rotate-[2deg] bg-[#EAE1D2] shadow-[0_6px_18px_-8px_rgba(16,37,77,0.18)]"
        style={{ clipPath: TORN_SCRAP_CLIP }}
      />

      {/* Bottom-Left Offset Torn Kraft Paper Backing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[54%] w-[48%] -rotate-[1.5deg] bg-[#EFE8DB] shadow-[0_6px_18px_-8px_rgba(16,37,77,0.18)]"
        style={{ clipPath: TORN_SCRAP_CLIP }}
      />

      {/* Main White Torn-Edge Photographic Frame */}
      <div className="relative z-10 filter drop-shadow-[0_14px_26px_rgba(16,37,77,0.18)] transition-transform duration-300 hover:-translate-y-0.5">
        <div
          className="bg-[#FDFCFA] p-2.5 sm:p-3.5"
          style={{ clipPath: TORN_OUTER_CLIP }}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
