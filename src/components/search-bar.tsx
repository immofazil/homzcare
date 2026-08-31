"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { services, areas, blogPosts, type Service, type Area, type BlogPost } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";
import { 
  HiOutlineMagnifyingGlass, 
  HiOutlineXMark, 
  HiOutlineArrowRight, 
  HiOutlineSparkles, 
  HiOutlineMapPin,
  HiOutlineDocumentText,
  HiOutlineWrenchScrewdriver
} from "react-icons/hi2";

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

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  onNavigate?: () => void;
  autoFocus?: boolean;
}

export function SearchBar({
  placeholder = "Search services, areas, guides...",
  className = "",
  onNavigate,
  autoFocus = false,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut (Cmd+K / Ctrl+K / /)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      } else if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Search indexing and filtering
  const results = useMemo<SearchResultItem[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    const items: SearchResultItem[] = [];

    // 1. Search Services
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
          subtitle: s.tagline || s.description.slice(0, 80) + "...",
          href: `/services/${s.slug}`,
          badge: "Service",
        });
      }
    });

    // 2. Search Areas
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

    // 3. Search Blog Posts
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

    return items.slice(0, 7);
  }, [query]);

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(-1);
  }, [results]);

  const handleSelect = useCallback(
    (href: string) => {
      setIsOpen(false);
      setQuery("");
      if (onNavigate) onNavigate();
      router.push(href);
    },
    [router, onNavigate]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIndex >= 0 && selectedIndex < results.length) {
      handleSelect(results[selectedIndex].href);
    } else if (query.trim()) {
      handleSelect(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Search Input Box */}
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-ink-mute">
          <HiOutlineMagnifyingGlass className="h-4 w-4 text-navy/70" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          autoFocus={autoFocus}
          placeholder={placeholder}
          aria-label="Search services, areas, and guides"
          style={{ paddingLeft: "2.75rem", paddingRight: "5rem" }}
          className="w-full rounded-full border border-line bg-soft/70 !pl-11 !pr-20 py-2 text-[14px] text-ink placeholder:text-ink-mute/80 transition-all duration-200 hover:bg-white hover:border-navy/40 focus:border-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy/10"
        />

        <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 gap-1.5">
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setIsOpen(true);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="p-1 rounded-full text-ink-mute hover:text-navy hover:bg-soft transition-colors"
            >
              <HiOutlineXMark className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-line/80 bg-white px-1.5 py-0.5 text-[10px] font-medium text-ink-mute/90 shadow-2xs">
              <span className="text-[11px]">⌘</span>K
            </kbd>
          )}
        </div>
      </form>

      {/* Instant Dropdown Results */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[420px] w-full min-w-[300px] sm:min-w-[360px] overflow-hidden rounded-2xl border border-line bg-white shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150">
          {query.trim() === "" ? (
            /* Quick Popular Searches */
            <div className="p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-mute mb-2.5">
                <HiOutlineSparkles className="text-gold h-3.5 w-3.5" /> Popular Searches
              </div>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_SEARCHES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setQuery(item);
                      inputRef.current?.focus();
                    }}
                    className="inline-flex items-center rounded-lg bg-soft hover:bg-navy/10 hover:text-navy px-2.5 py-1 text-xs font-medium text-ink-soft transition-colors cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            /* Search Result Items */
            <div className="flex flex-col">
              <div className="px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-ink-mute bg-soft/50 border-b border-line/60 flex justify-between items-center">
                <span>Matching Results ({results.length})</span>
                <span className="text-[10px] lowercase text-ink-mute/70">Press ↑↓ to navigate</span>
              </div>
              <ul className="max-h-[300px] overflow-y-auto divide-y divide-line/40 py-1">
                {results.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(item.href)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-start gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer ${
                          isSelected ? "bg-soft-2 text-navy" : "hover:bg-soft text-ink"
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                            item.type === "service"
                              ? "bg-navy/10 text-navy"
                              : item.type === "area"
                              ? "bg-green/10 text-green-dark"
                              : "bg-gold/15 text-gold"
                          }`}
                        >
                          {item.type === "service" && <HiOutlineWrenchScrewdriver className="h-4 w-4" />}
                          {item.type === "area" && <HiOutlineMapPin className="h-4 w-4" />}
                          {item.type === "blog" && <HiOutlineDocumentText className="h-4 w-4" />}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[13px] leading-snug truncate">
                              {item.title}
                            </span>
                            <span
                              className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                                item.type === "service"
                                  ? "bg-navy/10 text-navy"
                                  : item.type === "area"
                                  ? "bg-green/10 text-green-dark"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {item.badge}
                            </span>
                          </div>
                          <p className="text-[12px] text-ink-mute truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>

                        <HiOutlineArrowRight
                          className={`h-4 w-4 shrink-0 mt-1.5 transition-transform ${
                            isSelected ? "translate-x-0.5 text-navy" : "text-line"
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* View all results footer */}
              <div className="p-2 border-t border-line/60 bg-soft/30">
                <button
                  type="button"
                  onClick={() => handleSelect(`/search?q=${encodeURIComponent(query.trim())}`)}
                  className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-navy hover:text-green-dark transition-colors cursor-pointer"
                >
                  <span>See all results for &ldquo;{query}&rdquo;</span>
                  <HiOutlineArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* No Results State */
            <div className="p-6 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-soft text-ink-mute mb-2">
                <HiOutlineMagnifyingGlass className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-ink">No results for &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-ink-mute mt-1">
                Looking for custom assistance or a service not listed?
              </p>
              <div className="mt-3 flex items-center justify-center gap-2">
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=Hi%20Homzcare,%20I'm%20looking%20for%20help%20with:%20${encodeURIComponent(
                    query
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-green text-white text-xs font-semibold px-3 py-1.5 hover:bg-green-dark transition-colors"
                >
                  Chat on WhatsApp
                </a>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-1 rounded-lg bg-navy text-white text-xs font-semibold px-3 py-1.5 hover:bg-navy-dark transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
