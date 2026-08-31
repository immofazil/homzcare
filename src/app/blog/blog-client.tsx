"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { type BlogPost } from "@/lib/data";
import { HiOutlineArrowRight, HiOutlineClock } from "react-icons/hi2";

export interface BlogClientProps {
  posts: BlogPost[];
}

export function BlogClient({ posts }: BlogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const cats = Array.from(new Set(posts.map((p) => p.category)));
    return ["all", ...cats];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "all") return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  const leadPost = filteredPosts[0];
  const secondaryPosts = filteredPosts.slice(1, 4);
  const archivePosts = filteredPosts.slice(4);

  return (
    <div className="w-full">
      {/* Category Filter Pills (Unboxed, Elegant) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none border-b border-line/50">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          const label = cat === "all" ? "All Publications" : cat;
          const count =
            cat === "all"
              ? posts.length
              : posts.filter((p) => p.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                isActive
                  ? "bg-navy text-white shadow-xs ring-2 ring-navy/20"
                  : "bg-soft text-ink-soft hover:bg-soft-2 hover:text-navy"
              }`}
            >
              <span>{label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                  isActive ? "bg-green text-white" : "bg-line text-ink-mute"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* LEAD FEATURED STORY (Hero Magazine Split) */}
      {leadPost && (
        <section className="mb-16 md:mb-20">
          <Link
            href={`/blog/${leadPost.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Lead Image (6 Cols) */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] sm:aspect-[16/10] w-full rounded-3xl overflow-hidden bg-navy shadow-md group-hover:shadow-xl transition-all duration-500">
                <Image
                  src={leadPost.featuredImage.url}
                  alt={leadPost.featuredImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
            </div>

            {/* Lead Text Content (6 Cols) */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              {/* Category & Date Metadata */}
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-green font-heading mb-3">
                <span>{leadPost.category}</span>
                <span className="text-line">•</span>
                <span className="text-ink-mute font-medium">
                  {leadPost.readTime}
                </span>
                <span className="text-line">•</span>
                <span className="text-ink-mute font-medium lowercase">
                  {new Date(leadPost.publishDate).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              {/* Lead Headline */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-navy group-hover:text-green transition-colors leading-[1.2] tracking-tight font-heading mb-4">
                {leadPost.title}
              </h2>

              {/* Lead Excerpt */}
              <p className="text-base sm:text-lg text-ink-soft leading-relaxed font-sans mb-6">
                {leadPost.excerpt}
              </p>

              {/* Key Takeaways Mini Preview */}
              {leadPost.keyTakeaways && leadPost.keyTakeaways.length > 0 && (
                <div className="mb-6 space-y-1.5 border-l-2 border-green/60 pl-3.5">
                  <div className="text-xs font-bold text-navy uppercase tracking-wider font-heading">
                    Key Investigation Takeaway:
                  </div>
                  <p className="text-xs sm:text-sm text-ink-soft line-clamp-2">
                    {leadPost.keyTakeaways[0]}
                  </p>
                </div>
              )}

              {/* Author Attribution & Read CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-line/60">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-navy/10 text-navy font-bold flex items-center justify-center text-xs font-heading">
                    {leadPost.author.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-navy font-heading">
                      {leadPost.author.name}
                    </div>
                    <div className="text-[11px] text-ink-mute">
                      {leadPost.author.role || "Technical Lead"}
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-green group-hover:text-navy transition-colors font-heading">
                  <span>Read Full Guide</span>
                  <HiOutlineArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* SECONDARY EDITORIAL JOURNAL (Unboxed 3-Column Stream) */}
      {secondaryPosts.length > 0 && (
        <section className="mb-16 md:mb-20 pt-12 border-t border-line/60">
          <div className="mb-8">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-green font-heading mb-1">
              Curated Technical Guides
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
              Practical Engineering & Maintenance
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {secondaryPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col h-full"
              >
                {/* Photo Header (Clean, Zero Box Container) */}
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-navy/5 mb-4 shadow-2xs group-hover:shadow-md transition-shadow">
                  <Image
                    src={post.featuredImage.url}
                    alt={post.featuredImage.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Metadata Line */}
                <div className="flex items-center gap-2 text-xs font-semibold text-ink-mute mb-2">
                  <span className="text-green font-bold uppercase tracking-wider font-heading">
                    {post.category}
                  </span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                {/* Title */}
                <h4 className="text-lg sm:text-xl font-bold text-navy group-hover:text-green transition-colors leading-snug font-heading mb-2">
                  {post.title}
                </h4>

                {/* Excerpt */}
                <p className="text-sm text-ink-soft leading-relaxed font-sans line-clamp-3 mb-4 flex-1">
                  {post.excerpt}
                </p>

                {/* Clean Footer Link */}
                <div className="pt-3 border-t border-line/40 flex items-center justify-between text-xs font-semibold">
                  <span className="text-ink-mute">
                    {new Date(post.publishDate).toLocaleDateString("en-GB", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1 text-navy group-hover:text-green font-bold transition-colors">
                    <span>Read Article</span>
                    <HiOutlineArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* TECHNICAL ARCHIVE & DIRECTORY STREAM (Numbered Typographic Rows) */}
      {archivePosts.length > 0 && (
        <section className="pt-12 border-t border-line/60">
          <div className="mb-8">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-green font-heading mb-1">
              Technical Archive
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-navy font-heading">
              Additional Homeowner Guides
            </h3>
          </div>

          <div className="divide-y divide-line/60">
            {archivePosts.map((post, idx) => {
              const indexFormatted = String(
                filteredPosts.indexOf(post) + 1
              ).padStart(2, "0");

              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group py-5 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-200"
                >
                  <div className="flex items-start gap-4 sm:gap-6 flex-1 min-w-0">
                    <span className="text-base sm:text-lg font-bold text-ink-mute group-hover:text-green transition-colors font-heading pt-0.5">
                      {indexFormatted}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2.5 text-xs text-ink-mute mb-1">
                        <span className="text-green font-bold uppercase tracking-wider font-heading">
                          {post.category}
                        </span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                        <span>•</span>
                        <span>
                          {new Date(post.publishDate).toLocaleDateString(
                            "en-GB",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </span>
                      </div>

                      <h4 className="text-lg sm:text-xl font-bold text-navy group-hover:text-green transition-colors font-heading leading-snug">
                        {post.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-ink-soft font-sans line-clamp-1 mt-1">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-bold text-navy group-hover:text-green transition-colors shrink-0 self-end md:self-center font-heading">
                    <span>Read Publication</span>
                    <HiOutlineArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export default BlogClient;
