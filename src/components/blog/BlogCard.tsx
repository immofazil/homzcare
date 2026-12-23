import React from "react";
import Link from "next/link";
import Image from "next/image";
import { type BlogPost } from "@/lib/data";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * Deterministic YYYY-MM-DD -> "Month Day, Year" formatter
 * Prevents SSR / client hydration mismatches across timezones & locales.
 */
export function formatEditorialDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (!Number.isFinite(year) || monthIdx < 0 || monthIdx > 11 || !Number.isFinite(day)) {
    return isoDate;
  }
  return `${MONTHS[monthIdx]} ${day}, ${year}`;
}

export interface BlogCardProps {
  post: BlogPost;
  variant?: "featured" | "standard" | "horizontal";
  aspect?: "16/10" | "4/3";
  priority?: boolean;
}

export function BlogCard({
  post,
  variant = "standard",
  aspect = "16/10",
  priority = false,
}: BlogCardProps) {
  if (variant === "horizontal") {
    return (
      <article className="group">
        <Link
          href={`/blog/${post.slug}`}
          className="flex items-center gap-4 sm:gap-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-4 rounded-xl"
        >
          <div className="relative w-[124px] sm:w-[168px] shrink-0 aspect-[16/10] rounded-xl overflow-hidden bg-[#F1F5F9]">
            <Image
              src={post.featuredImage.url}
              alt={post.featuredImage.alt || post.title}
              fill
              sizes="(max-width: 640px) 124px, 168px"
              priority={priority}
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] sm:text-[17px] font-bold font-heading text-[#10254D] leading-[1.3] tracking-[-0.01em] line-clamp-2 group-hover:text-[#1F7A35] transition-colors">
              {post.title}
            </h3>

            <p className="mt-2 text-[12px] text-[#64748B] font-sans leading-none">
              {post.readTime}
            </p>
          </div>
        </Link>
      </article>
    );
  }

  const aspectClass = aspect === "4/3" ? "aspect-[4/3]" : "aspect-[16/10]";
  const isFeatured = variant === "featured";

  return (
    <article className="group flex flex-col">
      <Link
        href={`/blog/${post.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-4 rounded-xl"
      >
        {/* Crisp Borderless Rounded Thumbnail */}
        <div
          className={`relative w-full ${aspectClass} rounded-xl overflow-hidden bg-[#F1F5F9]`}
        >
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.alt || post.title}
            fill
            sizes={
              isFeatured
                ? "(max-width: 1024px) 100vw, 50vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
            priority={priority}
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        {/* Clean Editorial Title & Read Time */}
        <div className="mt-3.5 sm:mt-4">
          <h3
            className={`font-bold font-heading text-[#10254D] group-hover:text-[#1F7A35] transition-colors ${
              isFeatured
                ? "text-[20px] sm:text-[22px] leading-[1.28] tracking-[-0.015em]"
                : "text-[16px] sm:text-[17px] leading-[1.32] tracking-[-0.01em] line-clamp-2"
            }`}
          >
            {post.title}
          </h3>

          <p className="mt-2 text-[12px] text-[#64748B] font-sans leading-none">
            {post.readTime}
          </p>
        </div>
      </Link>
    </article>
  );
}
