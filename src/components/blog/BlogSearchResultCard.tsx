"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  findRanges,
  searchWords,
  snippetAround,
  type BlogSearchResult,
} from "@/lib/blog-search";

const INITIAL_MATCHES = 3;

function Highlighted({ text, words }: { text: string; words: string[] }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const [start, end] of findRanges(text, words)) {
    parts.push(text.slice(last, start));
    parts.push(
      <mark key={start} className="rounded-[3px] bg-[#FFE58A] px-0.5 text-[#10254D] font-semibold">
        {text.slice(start, end)}
      </mark>
    );
    last = end;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

export function BlogSearchResultCard({
  result,
  query,
}: {
  result: BlogSearchResult;
  query: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const { post, matches } = result;
  const words = searchWords(query);
  const shown = expanded ? matches : matches.slice(0, INITIAL_MATCHES);
  const linkTo = (index: number) =>
    `/blog/${post.slug}?find=${encodeURIComponent(words.join(" "))}&at=${index}`;

  return (
    <article className="grid grid-cols-[104px_minmax(0,1fr)] sm:grid-cols-[200px_minmax(0,1fr)] gap-x-4 sm:gap-x-7 gap-y-3 py-6 sm:py-7">
      <Link
        href={linkTo(matches[0].index)}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block self-start aspect-[16/10] overflow-hidden rounded-xl bg-[#F1F5F9] sm:row-span-2"
      >
        <Image
          src={post.featuredImage.url}
          alt={post.featuredImage.alt || post.title}
          fill
          sizes="(max-width: 640px) 104px, 200px"
          className="object-cover object-center"
        />
      </Link>

      <div className="min-w-0">
        <h3 className="text-[16px] sm:text-[19px] font-bold font-heading leading-[1.3] tracking-[-0.01em] text-[#10254D]">
          <Link
            href={linkTo(matches[0].index)}
            className="hover:text-[#1F7A35] transition-colors"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-[13px] font-sans text-[#64748B]">
          Found in {matches.length} {matches.length === 1 ? "place" : "places"}
        </p>
      </div>

      <div className="col-span-2 sm:col-span-1 sm:col-start-2 min-w-0">
        <ul className="space-y-2">
          {shown.map((match) => (
            <li key={match.index}>
              <Link
                href={linkTo(match.index)}
                className="block rounded-xl bg-[#F4F7FC] hover:bg-[#E8F0FA] px-4 py-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D]"
              >
                <span className="block text-[13px] font-semibold font-sans text-[#10254D]">
                  {match.where}
                </span>
                <span className="mt-1 block text-[14px] font-sans text-[#334155] leading-[1.6]">
                  <Highlighted text={snippetAround(match.text, words)} words={words} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {matches.length > INITIAL_MATCHES && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="mt-2 min-h-[44px] text-[13px] font-semibold font-sans text-[#10254D] hover:text-[#1F7A35] underline underline-offset-4 cursor-pointer"
          >
            {expanded ? "Show fewer" : `Show all ${matches.length} places`}
          </button>
        )}
      </div>
    </article>
  );
}
