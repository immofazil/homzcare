"use client";

import React, { useState, useRef, useEffect } from "react";
import { HiOutlineMagnifyingGlass, HiOutlineXMark, HiOutlineChevronDown } from "react-icons/hi2";

export interface BlogFilterOptions {
  category: string;
  search: string;
  sortBy: "latest" | "oldest";
}

interface BlogFiltersProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: "latest" | "oldest";
  onSortChange: (sort: "latest" | "oldest") => void;
  totalResults: number;
}

export function BlogFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalResults,
}: BlogFiltersProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(Boolean(searchQuery));
  const searchInputRef = useRef<HTMLInputElement>(null);

  // When user opens search, focus input
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleToggleSearch = () => {
    if (isSearchOpen && searchQuery) {
      // Clear query if open and has text
      onSearchChange("");
      setIsSearchOpen(false);
    } else {
      setIsSearchOpen(!isSearchOpen);
    }
  };

  const handleClearSearch = () => {
    onSearchChange("");
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  return (
    <div className="w-full mb-10 md:mb-12">
      <div className="bg-white rounded-2xl border border-line/90 shadow-xs p-3.5 sm:p-4 md:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4">
          
          {/* Left Controls: Category Dropdown & Expandable Search */}
          <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
            
            {/* Category Filter Dropdown */}
            <div className="relative min-w-[200px] sm:min-w-[240px] flex-1 sm:flex-initial">
              <label htmlFor="blog-category-filter" className="sr-only">
                Filter by Category
              </label>
              <div className="relative">
                <select
                  id="blog-category-filter"
                  value={selectedCategory}
                  onChange={(e) => onCategoryChange(e.target.value)}
                  className="w-full appearance-none rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-line text-xs sm:text-sm font-semibold text-navy py-2.5 pl-3.5 pr-9 font-heading transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                >
                  <option value="all">All Categories</option>
                  {categories
                    .filter((c) => c !== "all")
                    .map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                </select>
                <HiOutlineChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Expandable Search Input */}
            <div className="relative flex items-center">
              {isSearchOpen ? (
                <div className="flex items-center w-full sm:w-[260px] md:w-[320px] transition-all duration-200">
                  <div className="relative w-full">
                    <HiOutlineMagnifyingGlass
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder="Search practical guides..."
                      aria-label="Search blog articles"
                      className="w-full rounded-xl bg-slate-50 border border-line text-xs sm:text-sm text-navy font-sans py-2.5 pl-9 pr-8 transition-all focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy focus:bg-white placeholder:text-slate-400"
                    />
                    {searchQuery ? (
                      <button
                        type="button"
                        onClick={handleClearSearch}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-navy transition-colors rounded-full"
                        aria-label="Clear search input"
                      >
                        <HiOutlineXMark className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsSearchOpen(false)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-navy transition-colors rounded-full"
                        aria-label="Close search"
                      >
                        <HiOutlineXMark className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-line text-xs sm:text-sm font-semibold text-slate-700 hover:text-navy font-heading transition-colors cursor-pointer"
                  aria-expanded={false}
                  aria-label="Expand blog search input"
                >
                  <HiOutlineMagnifyingGlass className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  <span className="hidden sm:inline">Search</span>
                </button>
              )}
            </div>

            {/* Active Query or Filter Pill with Reset */}
            {(selectedCategory !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  onCategoryChange("all");
                  onSearchChange("");
                  setIsSearchOpen(false);
                }}
                className="text-xs font-semibold text-slate-500 hover:text-red-600 underline transition-colors cursor-pointer ml-auto sm:ml-0"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Right Controls: Results Count & Sort Dropdown */}
          <div className="flex items-center justify-between sm:justify-end gap-4 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100">
            {/* Total Results Counter */}
            <span className="text-xs text-slate-500 font-sans font-medium">
              Showing <strong className="text-navy font-bold">{totalResults}</strong>{" "}
              {totalResults === 1 ? "article" : "articles"}
            </span>

            {/* Sort Dropdown */}
            <div className="relative min-w-[130px]">
              <label htmlFor="blog-sort-select" className="sr-only">
                Sort articles
              </label>
              <div className="relative">
                <select
                  id="blog-sort-select"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as "latest" | "oldest")}
                  className="w-full appearance-none rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-line text-xs sm:text-sm font-semibold text-navy py-2.5 pl-3 pr-8 font-heading transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                >
                  <option value="latest">Latest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
                <HiOutlineChevronDown
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
