"use client";

import React, { useState, useMemo } from "react";
import { type BlogPost } from "@/lib/data";
import { BlogCard } from "./BlogCard";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi2";

interface BlogGridProps {
  posts: BlogPost[];
  itemsPerPage?: number;
  onResetFilters?: () => void;
}

export function BlogGrid({
  posts,
  itemsPerPage = 6,
  onResetFilters,
}: BlogGridProps) {
  const [pagination, setPagination] = useState<{ posts: BlogPost[]; page: number }>({
    posts,
    page: 1,
  });

  const currentPage = pagination.posts === posts ? pagination.page : 1;

  const totalPages = Math.ceil(posts.length / itemsPerPage);

  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return posts.slice(startIndex, startIndex + itemsPerPage);
  }, [posts, currentPage, itemsPerPage]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPagination({ posts, page: newPage });
      // Smoothly scroll back to the top of the grid
      const gridElem = document.getElementById("blog-grid-top");
      if (gridElem) {
        gridElem.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  // If no posts match
  if (posts.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-line/80 p-10 sm:p-14 text-center max-w-xl mx-auto shadow-xs my-8">
        <h3 className="text-xl font-bold text-navy font-heading mb-2">
          No articles found
        </h3>
        <p className="text-sm text-slate-500 font-sans leading-relaxed mb-6">
          We couldn&apos;t find any engineering guides matching your current search or category filter.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="btn btn-primary text-xs uppercase tracking-wider font-bold !py-2.5 !px-6"
          >
            Clear all filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div id="blog-grid-top" className="scroll-mt-24">
      {/* 3-Column Grid on Desktop, 2 Columns on Tablet, 1 Column on Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {paginatedPosts.map((post, idx) => (
          <BlogCard
            key={post.slug}
            post={post}
            priority={idx < 3 && currentPage === 1}
          />
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="mt-12 sm:mt-16 pt-8 border-t border-line/70 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Status info */}
          <span className="text-xs sm:text-sm text-slate-500 font-sans">
            Showing Page <strong className="text-navy">{currentPage}</strong> of{" "}
            <strong className="text-navy">{totalPages}</strong> ({posts.length} total articles)
          </span>

          {/* Numbered Buttons & Prev/Next */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Previous Page Button */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Go to previous page"
              className={`inline-flex items-center justify-center h-10 px-3.5 rounded-xl border text-xs font-bold font-heading transition-all ${
                currentPage === 1
                  ? "border-slate-200 text-slate-300 bg-slate-50/50 cursor-not-allowed"
                  : "border-line bg-white text-navy hover:bg-slate-50 hover:border-navy cursor-pointer shadow-xs"
              }`}
            >
              <HiOutlineArrowLeft className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              <span>Prev</span>
            </button>

            {/* Page Number Buttons */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
              const isActive = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  aria-label={`Go to page ${pageNum}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`h-10 min-w-10 px-3 rounded-xl text-xs sm:text-sm font-bold font-heading transition-all ${
                    isActive
                      ? "bg-navy text-white shadow-xs"
                      : "bg-white border border-line text-navy hover:bg-slate-50 hover:border-navy cursor-pointer shadow-xs"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {/* Next Page Button */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Go to next page"
              className={`inline-flex items-center justify-center h-10 px-3.5 rounded-xl border text-xs font-bold font-heading transition-all ${
                currentPage === totalPages
                  ? "border-slate-200 text-slate-300 bg-slate-50/50 cursor-not-allowed"
                  : "border-line bg-white text-navy hover:bg-slate-50 hover:border-navy cursor-pointer shadow-xs"
              }`}
            >
              <span>Next</span>
              <HiOutlineArrowRight className="h-3.5 w-3.5 ml-1" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
