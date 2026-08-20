"use client";

import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { services, areas, blogPosts, type Service, type Area, type BlogPost } from "@/lib/data";
import {
  HiOutlineMagnifyingGlass,
  HiOutlineXMark,
  HiOutlineArrowRight,
  HiOutlineSparkles,
  HiOutlineMapPin,
  HiOutlineDocumentText,
  HiOutlineWrenchScrewdriver,
  HiOutlineCheckBadge,
} from "react-icons/hi2";

type CategoryFilter = "all" | "service" | "area" | "blog";

interface SearchResultItem {
  id: string;
  type: "service" | "area" | "blog";
  title: string;
  subtitle: string;
  href: string;
  badge: string;
}

const POPULAR_SEARCHES = [
  "CCTV & Surveillance",
  "Smart Lighting",
  "Access Control",
  "Home Automation",
  "AC & Energy Management",
  "Audio & Video Solutions",
  "Maintenance & Support",
  "Dubai Marina",
];

export function ExpandableSearch({ className = "" }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery("");
      setSelectedIndex(-1);
      setActiveCategory("all");
    }
  }, [isOpen]);

  // Keyboard shortcut (Cmd+K / Ctrl+K / / / Esc)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (
        e.key === "/" &&
        !isOpen &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setIsOpen(true);
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Filtered live results
  const rawResults = useMemo<SearchResultItem[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    const items: SearchResultItem[] = [];

    // 1. Services
    services.forEach((s: Service) => {
      const matchScore =
        (s.name.toLowerCase().includes(trimmed) ? 10 : 0) +
        (s.shortName.toLowerCase().includes(trimmed) ? 10 : 0) +
        (s.tagline.toLowerCase().includes(trimmed) ? 5 : 0) +
        (s.description.toLowerCase().includes(trimmed) ? 4 : 0) +
        (s.keywords.some((k) => k.toLowerCase().includes(trimmed)) ? 6 : 0) +
        (s.included.some((inc) => inc.toLowerCase().includes(trimmed)) ? 3 : 0);

      if (matchScore > 0) {
        items.push({
          id: `service-${s.slug}`,
          type: "service",
          title: s.name,
          subtitle: s.tagline || s.description.slice(0, 75) + "...",
          href: `/services/${s.slug}`,
          badge: "Service",
        });
      }
    });

    // 2. Areas
    areas.forEach((a: Area) => {
      const match =
        a.name.toLowerCase().includes(trimmed) ||
        a.description.toLowerCase().includes(trimmed) ||
        a.landmark.toLowerCase().includes(trimmed) ||
        a.nearby.some((n) => n.toLowerCase().includes(trimmed)) ||
        a.propertyTypes.some((p) => p.toLowerCase().includes(trimmed));

      if (match) {
        items.push({
          id: `area-${a.slug}`,
          type: "area",
          title: a.name,
          subtitle: `${a.landmark} · ${a.propertyTypes.join(", ")}`,
          href: "/areas-we-serve",
          badge: "Area",
        });
      }
    });

    // 3. Blog Posts
    blogPosts.forEach((b: BlogPost) => {
      const match =
        b.title.toLowerCase().includes(trimmed) ||
        b.excerpt.toLowerCase().includes(trimmed) ||
        b.category.toLowerCase().includes(trimmed);

      if (match) {
        items.push({
          id: `blog-${b.slug}`,
          type: "blog",
          title: b.title,
          subtitle: `${b.category} · ${b.readTime}`,
          href: `/blog/${b.slug}`,
          badge: "Guide",
        });
      }
    });

    return items;
  }, [query]);

  // Apply Category Tab Filter
  const filteredResults = useMemo(() => {
    if (activeCategory === "all") return rawResults.slice(0, 7);
    return rawResults.filter((r) => r.type === activeCategory).slice(0, 7);
  }, [rawResults, activeCategory]);

  const handleSelect = useCallback(
    (href: string) => {
      setIsOpen(false);
      setQuery("");
      router.push(href);
    },
    [router]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIndex >= 0 && selectedIndex < filteredResults.length) {
      handleSelect(filteredResults[selectedIndex].href);
    } else if (query.trim()) {
      handleSelect(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filteredResults.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredResults.length - 1));
    }
  };

  const getItemIcon = (type: "service" | "area" | "blog") => {
    switch (type) {
      case "service":
        return <HiOutlineWrenchScrewdriver className="h-4 w-4 text-navy" />;
      case "area":
        return <HiOutlineMapPin className="h-4 w-4 text-green" />;
      case "blog":
        return <HiOutlineDocumentText className="h-4 w-4 text-sky-600" />;
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* 1. Default State: Clean Borderless Search Icon Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Search services, areas, and topics"
        aria-expanded={isOpen}
        title="Search (⌘K)"
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 focus:outline-none active:scale-95 select-none ${
          isOpen
            ? "bg-navy text-white shadow-sm"
            : "text-ink/75 hover:text-navy hover:bg-soft"
        }`}
      >
        <HiOutlineMagnifyingGlass className="h-5 w-5" />
      </button>

      {/* 2. Expanded Search Overlay / Dropdown Panel (Wider, Spacious Layout) */}
      {isOpen && (
        <>
          {/* Subtle Backdrop Dim for Mobile & Focus */}
          <div
            className="fixed inset-0 z-40 bg-navy/20 backdrop-blur-xs md:hidden"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          <div
            className="fixed inset-x-3 top-20 z-50 mx-auto max-w-2xl md:absolute md:inset-auto md:right-0 md:top-full md:mt-2.5 md:w-[620px] lg:w-[680px] xl:w-[720px] rounded-2xl border border-line/90 bg-white p-4 shadow-2xl animate-in fade-in slide-in-from-top-3 duration-200"
            role="dialog"
            aria-modal="true"
            aria-label="Search website"
          >
            {/* Search Input Header */}
            <form onSubmit={handleSubmit} className="relative flex items-center">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-navy">
                <HiOutlineMagnifyingGlass className="h-5 w-5" />
              </div>

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(-1);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search services, areas, or topics..."
                aria-label="Search query"
                style={{ paddingLeft: "3.25rem", paddingRight: "7.5rem" }}
                className="w-full rounded-xl border border-line bg-soft/70 !pl-[3.25rem] !pr-[7.5rem] py-3 text-[15px] font-medium text-ink placeholder:text-ink-mute/70 focus:border-green focus:bg-white focus:outline-none focus:ring-2 focus:ring-green/20 transition-all"
              />

              <div className="absolute inset-y-0 right-0 flex items-center pr-3 gap-1.5">
                {query ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear search text"
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-ink-mute hover:text-navy hover:bg-line/70 transition-colors"
                    title="Clear text"
                  >
                    <HiOutlineXMark className="h-4 w-4" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close search"
                  className="flex h-7 items-center gap-1 px-2.5 rounded-lg border border-line/80 bg-white text-[11px] font-semibold text-ink-mute hover:text-navy hover:border-navy/30 transition-colors shadow-2xs"
                  title="Close (Esc)"
                >
                  <span className="hidden sm:inline">Esc</span>
                  <HiOutlineXMark className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>

            {/* Category Filter Tabs (visible when searching or viewing suggestions) */}
            <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-line/60 overflow-x-auto pb-1 text-xs font-semibold scrollbar-none">
              <span className="text-[11px] uppercase tracking-wider text-ink-mute mr-1 shrink-0">Filter:</span>
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`px-3 py-1 rounded-full transition-all shrink-0 ${
                  activeCategory === "all"
                    ? "bg-navy text-white shadow-xs"
                    : "bg-soft text-ink-soft hover:bg-line/70"
                }`}
              >
                All Results
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("service")}
                className={`px-3 py-1 rounded-full transition-all shrink-0 ${
                  activeCategory === "service"
                    ? "bg-navy text-white shadow-xs"
                    : "bg-soft text-ink-soft hover:bg-line/70"
                }`}
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("area")}
                className={`px-3 py-1 rounded-full transition-all shrink-0 ${
                  activeCategory === "area"
                    ? "bg-navy text-white shadow-xs"
                    : "bg-soft text-ink-soft hover:bg-line/70"
                }`}
              >
                Areas
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("blog")}
                className={`px-3 py-1 rounded-full transition-all shrink-0 ${
                  activeCategory === "blog"
                    ? "bg-navy text-white shadow-xs"
                    : "bg-soft text-ink-soft hover:bg-line/70"
                }`}
              >
                Guides
              </button>
            </div>

            {/* Results Content Area */}
            <div className="mt-2.5 max-h-[360px] overflow-y-auto divide-y divide-line/40">
              {query.trim() === "" ? (
                /* Empty query state: popular searches */
                <div className="py-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-mute mb-2 px-2">
                    <HiOutlineSparkles className="text-gold h-3.5 w-3.5" /> Popular Searches
                  </div>
                  <div className="flex flex-wrap gap-1.5 px-2">
                    {POPULAR_SEARCHES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setQuery(term);
                          inputRef.current?.focus();
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-line bg-soft/60 px-2.5 py-1 text-xs font-medium text-ink hover:border-navy hover:bg-white hover:text-navy transition-all"
                      >
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : filteredResults.length > 0 ? (
                /* Filtered list of matching results */
                <ul className="py-1 space-y-1">
                  {filteredResults.map((item, idx) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(item.href)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-start gap-3 rounded-xl p-2.5 text-left transition-colors ${
                          selectedIndex === idx
                            ? "bg-soft-2 text-navy"
                            : "hover:bg-soft text-ink"
                        }`}
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white border border-line shadow-2xs">
                          {getItemIcon(item.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[14px] font-bold text-navy truncate">
                              {item.title}
                            </span>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                item.type === "service"
                                  ? "bg-navy/10 text-navy"
                                  : item.type === "area"
                                  ? "bg-green/10 text-green-dark"
                                  : "bg-sky-100 text-sky-700"
                              }`}
                            >
                              {item.badge}
                            </span>
                          </div>
                          <p className="text-[12px] text-ink-soft truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                /* No Results Found */
                <div className="py-8 text-center">
                  <p className="text-sm font-semibold text-ink">No results for &ldquo;{query}&rdquo;</p>
                  <p className="text-xs text-ink-mute mt-1">
                    Try searching for &quot;CCTV&quot;, &quot;Lighting&quot;, &quot;AC Repair&quot;, or &quot;Dubai Marina&quot;.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Search CTA */}
            {query.trim() && (
              <div className="mt-2 pt-2 border-t border-line/60">
                <button
                  type="button"
                  onClick={() => handleSelect(`/search?q=${encodeURIComponent(query.trim())}`)}
                  className="w-full flex items-center justify-between rounded-xl bg-soft/80 px-3 py-2 text-xs font-semibold text-navy hover:bg-navy hover:text-white transition-colors"
                >
                  <span>See all results for &ldquo;{query}&rdquo;</span>
                  <HiOutlineArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
