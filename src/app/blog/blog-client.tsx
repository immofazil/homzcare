"use client";

import React, { useState, useMemo } from "react";
import { type BlogPost } from "@/lib/data";
import { BlogFilters } from "@/components/blog/BlogFilters";
import { BlogGrid } from "@/components/blog/BlogGrid";

export interface BlogClientProps {
  posts: BlogPost[];
}

// Predefined categories specified in requirements plus any extra from data
const STANDARD_CATEGORIES = [
  "All Categories",
  "Smart Home",
  "CCTV & Security",
  "AC & Climate",
  "Home Maintenance",
  "Wi-Fi & Networking",
  "Handyman & Technical",
  "Electrical",
  "Plumbing",
];

export function BlogClient({ posts }: BlogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"latest" | "oldest">("latest");

  // Extract all available categories from post data and merge with standard ones
  const categories = useMemo(() => {
    const postCategories = Array.from(new Set(posts.map((p) => p.category)));
    const merged = Array.from(new Set([...STANDARD_CATEGORIES, ...postCategories]));
    return ["all", ...merged.filter((c) => c !== "All Categories")];
  }, [posts]);

  // Filter & Sort Logic
  const filteredPosts = useMemo(() => {
    let result = [...posts];

    // 1. Category Filter
    if (selectedCategory !== "all") {
      const target = selectedCategory.toLowerCase();
      result = result.filter((post) => {
        const cat = post.category.toLowerCase();
        if (cat === target) return true;
        if (target.includes("smart home") && cat.includes("smart home")) return true;
        if (target.includes("cctv") && cat.includes("cctv")) return true;
        if (target.includes("ac") && (cat.includes("ac") || cat.includes("climate"))) return true;
        if (target.includes("maintenance") && cat.includes("maintenance")) return true;
        if (target.includes("wi-fi") && (cat.includes("wi-fi") || cat.includes("networking"))) return true;
        if (target.includes("electrical") && (cat.includes("electrical") || cat.includes("lighting"))) return true;
        if (target.includes("plumbing") && (cat.includes("plumbing") || cat.includes("water"))) return true;
        if (target.includes("handyman") && cat.includes("handyman")) return true;
        return cat.includes(target) || target.includes(cat);
      });
    }

    // 2. Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((post) => {
        return (
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.category.toLowerCase().includes(q) ||
          post.author?.name?.toLowerCase().includes(q)
        );
      });
    }

    // 3. Sorting
    result.sort((a, b) => {
      const dateA = new Date(a.publishDate).getTime();
      const dateB = new Date(b.publishDate).getTime();
      return sortBy === "latest" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [posts, selectedCategory, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("latest");
  };

  return (
    <div className="w-full">
      {/* 1. Category Filters & Expandable Search Bar */}
      <BlogFilters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        totalResults={filteredPosts.length}
      />

      {/* 2. 3-Column Responsive Blog Card Grid & Pagination */}
      <BlogGrid
        posts={filteredPosts}
        itemsPerPage={6}
        onResetFilters={handleResetFilters}
      />
    </div>
  );
}
