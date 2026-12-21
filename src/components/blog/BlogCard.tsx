import React from "react";
import Link from "next/link";
import Image from "next/image";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { type BlogPost } from "@/lib/data";

interface BlogCardProps {
  post: BlogPost;
  priority?: boolean;
}

export function BlogCard({ post, priority = false }: BlogCardProps) {
  const formattedDate = new Date(post.publishDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="group flex flex-col justify-between h-full bg-white rounded-none border border-line/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden focus-within:ring-2 focus-within:ring-navy focus-within:ring-offset-2">
      <div>
        {/* Featured Image at Top (16:9) with subtle zoom on hover */}
        <Link
          href={`/blog/${post.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block relative aspect-[16/9] w-full overflow-hidden bg-slate-100"
        >
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.alt || post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            className="object-cover object-center"
          />
        </Link>

        {/* Card Body */}
        <div className="p-5 sm:p-6 pb-0">
          {/* Subtle Meta Row: Date and Category */}
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-sans mb-3 flex-wrap">
            <time dateTime={post.publishDate} className="text-slate-500 font-medium">
              {formattedDate}
            </time>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-[11px] font-heading">
              {post.category}
            </span>
          </div>

          {/* Blog Title (2 Lines Max) */}
          <h2 className="text-lg sm:text-xl font-bold text-navy font-heading leading-snug line-clamp-2 group-hover:text-blue transition-colors mb-2.5">
            <Link
              href={`/blog/${post.slug}`}
              className="focus:outline-none focus-visible:underline"
            >
              {post.title}
            </Link>
          </h2>

          {/* Short Excerpt (2-3 Lines Max) */}
          <p className="text-sm text-slate-600 font-sans leading-relaxed line-clamp-3 mb-5">
            {post.excerpt}
          </p>
        </div>
      </div>

      {/* Card Footer: Read More */}
      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 mt-auto">
        <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
          {/* Read More Link */}
          <Link
            href={`/blog/${post.slug}`}
            aria-label={`Read full article: ${post.title}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-navy group-hover:text-green transition-colors font-heading shrink-0"
          >
            <span>Read more</span>
            <HiOutlineArrowRight
              className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform duration-200"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
