import Image from "next/image";
import { HiStar } from "react-icons/hi2";

interface ReviewItem {
  id: string;
  author: string;
  location: string;
  quote: string;
  rating: number;
}

const REVIEWS: ReviewItem[] = [
  {
    id: "palm-jumeirah-ac",
    author: "Tariq Al Mansoori",
    location: "Palm Jumeirah",
    quote:
      "Booked Homzcare before summer for AC coil washing and duct cleaning at our Frond villa. The team arrived on schedule, shared a fixed written quote first, and restored strong cooling across every bedroom.",
    rating: 5,
  },
  {
    id: "dubai-springs-cleaning",
    author: "Nadia Haddad",
    location: "Dubai Springs",
    quote:
      "Their Homzcare technicians completed a full villa deep clean, water tank sanitization, and electrical safety check in one coordinated visit. Surfaces were protected throughout and zero mess was left behind.",
    rating: 5,
  },
  {
    id: "jumeirah-golf-estates-smart-home",
    author: "Daniel and Priya Nair",
    location: "Jumeirah Golf Estates",
    quote:
      "Clean concealed cabling for our villa 4K cameras and smart thermostat integration. Everything was configured on our phones with clear walkthrough training before sign-off.",
    rating: 5,
  },
  {
    id: "dubai-hills-cctv",
    author: "Omar Al Suwaidi",
    location: "Dubai Hills Estate",
    quote:
      "Had perimeter cameras, smart gate intercom, and outdoor garden lighting installed in two days. Neat trunking, punctual crew, and a fixed invoice that matched our approved quote to the dirham.",
    rating: 5,
  },
  {
    id: "al-barsha-mep",
    author: "Rana Khoury",
    location: "Al Barsha Villas",
    quote:
      "Called at 11 PM when a main breaker tripped in our villa. A licensed electrician arrived within 40 minutes, balanced the load safely, and followed up the next morning to confirm everything held steady.",
    rating: 5,
  },
  {
    id: "jbr-coastal-ac",
    author: "James Henderson",
    location: "Jumeirah Beach Residence",
    quote:
      "Coastal humidity wore down our outdoor AC coils quickly. Homzcare applied anti-corrosion servicing, installed keyless smart locks, and left the villa spotless before handing back the keys.",
    rating: 5,
  },
];

function RatingStars({ rating }: { rating: number }) {
  return (
    <div
      className="mt-2.5 flex items-center justify-start gap-1"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: rating }).map((_, idx) => (
        <HiStar key={idx} className="h-[18px] w-[18px] text-[#C89B2B]" aria-hidden="true" />
      ))}
      <span className="ml-1.5 font-raleway text-sm font-bold text-[#1B3A6B] tabular-nums">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

function ReviewCard({ review, duplicate = false }: { review: ReviewItem; duplicate?: boolean }) {
  return (
    <article
      aria-hidden={duplicate || undefined}
      className="relative shrink-0 w-[310px] sm:w-[350px] lg:w-[375px] bg-white rounded-2xl border border-[#10254D]/[0.09] px-7 pt-16 pb-7 text-left flex flex-col justify-between shadow-[0_6px_22px_-10px_rgba(16,37,77,0.12)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-14px_rgba(16,37,77,0.2)]"
    >
      {/* Centered Overlapping Profile Avatar */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 h-24 w-24 rounded-full overflow-hidden ring-[6px] ring-[#DCE8F6] bg-[#C9DCF3]">
        <Image
          src="/default-avatar.png"
          alt=""
          fill
          sizes="96px"
          className="object-cover object-center scale-[1.15]"
        />
      </div>

      <div>
        {/* Refined Centered Quote Mark */}
        <div className="flex justify-center mb-3.5" aria-hidden="true">
          <svg
            width="24"
            height="19"
            viewBox="0 0 30 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[#B8CBE2]"
          >
            <path
              d="M7.5 11.2C10.5 11.2 12.8 13.5 12.8 16.6C12.8 19.7 10.4 22.2 7.2 22.2C3.5 22.2 0.8 19.1 0.8 14.3C0.8 7.5 5 2.4 11.4 0.8L12.6 3.5C8.5 4.8 6.4 7.8 6.1 11.4C6.5 11.3 7 11.2 7.5 11.2ZM23.7 11.2C26.7 11.2 29 13.5 29 16.6C29 19.7 26.6 22.2 23.4 22.2C19.7 22.2 17 19.1 17 14.3C17 7.5 21.2 2.4 27.6 0.8L28.8 3.5C24.7 4.8 22.6 7.8 22.3 11.4C22.7 11.3 23.2 11.2 23.7 11.2Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <p className="font-raleway text-[15px] font-medium text-[#1E293B] leading-[1.65]">
          {review.quote}
        </p>
      </div>

      <div className="mt-6">
        <div className="font-bitter text-[16px] font-bold text-[#10254D] leading-snug">
          {review.author}
        </div>
        <div className="mt-0.5 font-raleway text-[13px] font-medium text-[#5A6577]">
          {review.location}
        </div>
        <RatingStars rating={review.rating} />
      </div>
    </article>
  );
}

export function CustomerReviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 py-14 sm:py-16 md:py-20 bg-[#DCE8F6] overflow-x-clip"
      aria-labelledby="customer-reviews-heading"
    >
      <div className="container-x">
        <h2
          id="customer-reviews-heading"
          className="reveal text-center font-bitter text-2xl sm:text-3xl md:text-4xl font-bold text-navy tracking-tight mb-4 sm:mb-6"
        >
          What Our Customers Say
        </h2>
      </div>

      {/* Seamless 60fps Infinite Horizontal Carousel (pauses smoothly on hover/focus) */}
      <div
        className="reveal-scale delay-100 reviews-marquee-viewport mt-2"
        role="region"
        aria-label="Customer reviews carousel"
      >
        <div className="reviews-marquee-track pt-16 pb-6">
          <div className="flex items-stretch gap-6 lg:gap-7 pr-6 lg:pr-7">
            {REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          <div className="flex items-stretch gap-6 lg:gap-7 pr-6 lg:pr-7" aria-hidden="true">
            {REVIEWS.map((review) => (
              <ReviewCard key={`dup-${review.id}`} review={review} duplicate />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CustomerReviews;
