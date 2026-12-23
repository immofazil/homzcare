"use client";

import React, { useMemo, useState } from "react";
import { type BlogPost } from "@/lib/data";
import { BlogCard } from "@/components/blog/BlogCard";

export interface BlogClientProps {
  posts: BlogPost[];
}

interface FilterTab {
  id: string;
  label: string;
  match: (post: BlogPost) => boolean;
}

const FILTER_TABS: FilterTab[] = [
  { id: "all", label: "All articles", match: () => true },
  {
    id: "maintenance",
    label: "Home Maintenance",
    match: (p) => {
      const c = p.category.toLowerCase();
      return (
        c.includes("maintenance") ||
        c.includes("handyman") ||
        c.includes("electrical")
      );
    },
  },
  {
    id: "ac",
    label: "AC & Climate",
    match: (p) => {
      const c = p.category.toLowerCase();
      return c.includes("ac") || c.includes("climate");
    },
  },
  {
    id: "smart-home",
    label: "Smart Home",
    match: (p) => {
      const c = p.category.toLowerCase();
      return (
        c.includes("smart home") ||
        c.includes("wi-fi") ||
        c.includes("network")
      );
    },
  },
  {
    id: "security",
    label: "CCTV & Security",
    match: (p) => {
      const c = p.category.toLowerCase();
      return c.includes("cctv") || c.includes("security");
    },
  },
  {
    id: "plumbing",
    label: "Plumbing & Water",
    match: (p) => {
      const c = p.category.toLowerCase();
      return c.includes("plumbing") || c.includes("water");
    },
  },
];

export function BlogClient({ posts }: BlogClientProps) {
  const [activeTab, setActiveTab] = useState<string>("all");

  // Deterministic newest-first ordering via ISO date string comparison
  const sortedPosts = useMemo(
    () => [...posts].sort((a, b) => b.publishDate.localeCompare(a.publishDate)),
    [posts]
  );

  // Only show filter buttons that actually have at least 1 matching article
  const availableTabs = useMemo(
    () => FILTER_TABS.filter((tab) => tab.id === "all" || sortedPosts.some(tab.match)),
    [sortedPosts]
  );

  const currentTab =
    availableTabs.find((tab) => tab.id === activeTab) ?? availableTabs[0];

  const filteredPosts = useMemo(
    () => sortedPosts.filter(currentTab.match),
    [sortedPosts, currentTab]
  );

  // Curated editorial bands when "All articles" is active
  const topFeatured = sortedPosts[0];
  const topSecondary = sortedPosts.slice(1, 3);
  const editorsLead = sortedPosts[3] ?? sortedPosts[0];
  const editorsStack = sortedPosts.slice(4, 7);

  return (
    <div className="w-full">
      {/* Horizontal Category Filter Buttons Row */}
      <div
        role="tablist"
        aria-label="Filter articles by topic"
        className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-9 sm:mb-11"
      >
        {availableTabs.map((tab) => {
          const isActive = tab.id === currentTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-[12.5px] sm:text-[13px] font-sans transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-2 ${
                isActive
                  ? "bg-[#10254D] text-white font-semibold shadow-xs"
                  : "bg-[#F3F5F8] text-[#334155] font-medium hover:bg-[#E7ECF3] hover:text-[#10254D]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {currentTab.id === "all" ? (
        <>
          {/* 1. Top Asymmetric 3-Article Showcase (1 Large Left + 2 Medium Right) */}
          {topFeatured && (
            <section aria-label="Featured articles" className="reveal">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
                <div className="lg:col-span-6">
                  <BlogCard
                    post={topFeatured}
                    variant="featured"
                    aspect="16/10"
                    priority
                  />
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
                  {topSecondary.map((post) => (
                    <BlogCard
                      key={post.slug}
                      post={post}
                      variant="standard"
                      priority
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 2. Editor's Picks Asymmetric Showcase (1 Large Left + 3 Compact Horizontal Right) */}
          {editorsLead && (
            <section
              aria-labelledby="editors-picks-heading"
              className="mt-16 sm:mt-24 reveal"
            >
              <h2
                id="editors-picks-heading"
                className="text-2xl sm:text-[32px] font-bold font-heading text-[#10254D] tracking-[-0.02em] leading-tight mb-7 sm:mb-8"
              >
                Editor&apos;s picks
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-6">
                  <BlogCard
                    post={editorsLead}
                    variant="featured"
                    aspect="4/3"
                  />
                </div>

                <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6">
                  {editorsStack.map((post) => (
                    <BlogCard
                      key={post.slug}
                      post={post}
                      variant="horizontal"
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 3. Full 3-Column Editorial Archive Grid (3 x 3 = 9 Articles) */}
          <section
            aria-labelledby="villa-guides-heading"
            className="mt-16 sm:mt-24 reveal"
          >
            <h2
              id="villa-guides-heading"
              className="text-2xl sm:text-[32px] font-bold font-heading text-[#10254D] tracking-[-0.02em] leading-tight mb-7 sm:mb-8"
            >
              Villa Care Guides
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10 sm:gap-y-12">
              {sortedPosts.map((post) => (
                <BlogCard key={post.slug} post={post} variant="standard" />
              ))}
            </div>
          </section>
        </>
      ) : (
        /* Category-Filtered Editorial Grid */
        <section aria-label={`${currentTab.label} articles`}>
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-7 sm:mb-8">
            <h2 className="text-2xl sm:text-[30px] font-bold font-heading text-[#10254D] tracking-[-0.02em] leading-tight">
              {currentTab.label}
              <span className="ml-2.5 text-sm font-sans font-medium text-[#64748B]">
                ({filteredPosts.length}{" "}
                {filteredPosts.length === 1 ? "article" : "articles"})
              </span>
            </h2>

            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className="text-xs sm:text-sm font-semibold font-sans text-[#10254D] hover:text-[#1F7A35] underline underline-offset-4 transition-colors cursor-pointer"
            >
              View all articles
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10 sm:gap-y-12">
            {filteredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} variant="standard" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
