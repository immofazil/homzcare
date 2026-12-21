import Image from "next/image";
import { HiStar } from "react-icons/hi2";

interface ReviewItem {
  id: string;
  name: string;
  quote: string;
  rating: number;
}

const REVIEWS: ReviewItem[] = [
  {
    id: "palm-jumeirah-ac",
    name: "Tariq Al Mansoori, Palm Jumeirah",
    quote:
      "Booked Homzcare before summer for AC coil washing and duct cleaning at our Frond villa. The team arrived on schedule, shared a fixed written quote first, and restored strong cooling across every bedroom.",
    rating: 5,
  },
  {
    id: "dubai-springs-cleaning",
    name: "Nadia Haddad, Dubai Springs",
    quote:
      "Their HomeCare technicians completed a full villa deep clean, water tank sanitization, and electrical safety check in one coordinated visit. Surfaces were protected throughout and zero mess was left behind.",
    rating: 5,
  },
  {
    id: "jumeirah-golf-estates-smart-home",
    name: "Daniel and Priya Nair, Jumeirah Golf Estates",
    quote:
      "Clean concealed cabling for our villa 4K cameras and smart thermostat integration. Everything was configured on our phones with clear walkthrough training before sign-off.",
    rating: 5,
  },
];

function RatingStars({ rating }: { rating: number }) {
  return (
    <div
      className="mt-3 flex items-center justify-center gap-1.5"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: rating }).map((_, idx) => (
        <HiStar key={idx} className="h-6 w-6 text-[#E8BD54]" aria-hidden="true" />
      ))}
      <span className="ml-1.5 text-base font-extrabold text-navy tabular-nums">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export function CustomerReviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 py-10 sm:py-12 md:py-14 bg-[#F4F7FC]"
      aria-labelledby="customer-reviews-heading"
    >
      <div className="container-x">
        <h2
          id="customer-reviews-heading"
          className="text-center text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy tracking-tight mb-14 sm:mb-16"
        >
          What Our Customers Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-7 lg:gap-x-8 gap-y-14 max-w-6xl mx-auto items-stretch">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="relative bg-white px-7 sm:px-8 pt-14 pb-9 text-center flex flex-col justify-between shadow-[0_6px_26px_-12px_rgba(27,58,107,0.12)]"
            >
              {/* Overlapping Grey Default Avatar */}
              <div className="absolute -top-9 left-1/2 -translate-x-1/2 h-[72px] w-[72px] rounded-full overflow-hidden ring-4 ring-white bg-slate-200 shadow-xs">
                <Image
                  src="/default-avatar.png"
                  alt=""
                  fill
                  sizes="72px"
                  className="object-cover object-center"
                />
              </div>

              <div>
                {/* Soft Light-Blue Quote Mark */}
                <div className="flex justify-center mb-4" aria-hidden="true">
                  <svg
                    width="30"
                    height="24"
                    viewBox="0 0 30 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-[#CBD8EA]"
                  >
                    <path
                      d="M7.5 11.2C10.5 11.2 12.8 13.5 12.8 16.6C12.8 19.7 10.4 22.2 7.2 22.2C3.5 22.2 0.8 19.1 0.8 14.3C0.8 7.5 5 2.4 11.4 0.8L12.6 3.5C8.5 4.8 6.4 7.8 6.1 11.4C6.5 11.3 7 11.2 7.5 11.2ZM23.7 11.2C26.7 11.2 29 13.5 29 16.6C29 19.7 26.6 22.2 23.4 22.2C19.7 22.2 17 19.1 17 14.3C17 7.5 21.2 2.4 27.6 0.8L28.8 3.5C24.7 4.8 22.6 7.8 22.3 11.4C22.7 11.3 23.2 11.2 23.7 11.2Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>

                <p className="text-sm sm:text-[15px] text-ink-soft leading-[1.68] font-sans">
                  {review.quote}
                </p>
              </div>

              <div className="mt-6">
                <div className="text-sm font-bold text-navy font-sans">
                  {review.name}
                </div>
                <RatingStars rating={review.rating} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomerReviews;
