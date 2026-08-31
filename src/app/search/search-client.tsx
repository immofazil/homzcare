"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { services, areas, blogPosts, type Service, type Area, type BlogPost } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";
import { 
  HiOutlineMagnifyingGlass, 
  HiOutlineMapPin, 
  HiOutlineDocumentText, 
  HiOutlineWrenchScrewdriver,
  HiOutlineArrowRight,
  HiOutlinePhone
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

type ResultType = "all" | "service" | "area" | "blog";

export function SearchClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<ResultType>("all");

  const results = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];

    const matchedServices = services
      .filter(
        (s: Service) =>
          s.name.toLowerCase().includes(q) ||
          s.shortName.toLowerCase().includes(q) ||
          s.tagline.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.keywords.some((k) => k.toLowerCase().includes(q)) ||
          s.included.some((inc) => inc.toLowerCase().includes(q))
      )
      .map((s) => ({
        id: `service-${s.slug}`,
        type: "service" as const,
        title: s.name,
        shortTitle: s.shortName,
        description: s.description,
        tagline: s.tagline,
        href: `/services/${s.slug}`,
        badge: "Service",
      }));

    const matchedAreas = areas
      .filter(
        (a: Area) =>
          a.name.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.landmark.toLowerCase().includes(q) ||
          a.nearby.some((n) => n.toLowerCase().includes(q)) ||
          a.propertyTypes.some((p) => p.toLowerCase().includes(q))
      )
      .map((a) => ({
        id: `area-${a.slug}`,
        type: "area" as const,
        title: a.name,
        shortTitle: a.name,
        description: a.description,
        tagline: `Landmark: ${a.landmark} · Coverage: ${a.propertyTypes.join(", ")}`,
        href: "/areas-we-serve",
        badge: "Area",
      }));

    const matchedBlogs = blogPosts
      .filter(
        (b: BlogPost) =>
          b.title.toLowerCase().includes(q) ||
          b.excerpt.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      )
      .map((b) => ({
        id: `blog-${b.slug}`,
        type: "blog" as const,
        title: b.title,
        shortTitle: b.title,
        description: b.excerpt,
        tagline: `${b.category} · ${b.readTime}`,
        href: `/blog/${b.slug}`,
        badge: "Guide",
      }));

    return [...matchedServices, ...matchedAreas, ...matchedBlogs];
  }, [searchTerm]);

  const filteredResults = useMemo(() => {
    if (activeTab === "all") return results;
    return results.filter((r) => r.type === activeTab);
  }, [results, activeTab]);

  const serviceCount = results.filter((r) => r.type === "service").length;
  const areaCount = results.filter((r) => r.type === "area").length;
  const blogCount = results.filter((r) => r.type === "blog").length;

  return (
    <div className="bg-soft/40 min-h-screen py-10 md:py-16">
      <div className="container-x max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="h-eyebrow">Search</h1>
          <h2 className="h-title">
            Search Homzcare
          </h2>
          <p className="mt-2 text-ink-soft text-base">
            Find smart home services, Dubai area coverage, and maintenance guides.
          </p>

          {/* Search Input Bar */}
          <div className="mt-6 relative max-w-2xl">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-navy">
              <HiOutlineMagnifyingGlass className="h-5 w-5" />
            </div>
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by service name, area, or keyword..."
              className="w-full rounded-xl border border-line bg-white pl-11 pr-4 py-3.5 text-base text-ink shadow-sm transition-all focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        {searchTerm.trim() !== "" && (
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-line">
            <button
              onClick={() => setActiveTab("all")}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "all"
                  ? "bg-navy text-white shadow-sm"
                  : "bg-white text-ink-soft hover:bg-soft border border-line"
              }`}
            >
              All Results ({results.length})
            </button>
            <button
              onClick={() => setActiveTab("service")}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "service"
                  ? "bg-navy text-white shadow-sm"
                  : "bg-white text-ink-soft hover:bg-soft border border-line"
              }`}
            >
              Services ({serviceCount})
            </button>
            <button
              onClick={() => setActiveTab("area")}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "area"
                  ? "bg-navy text-white shadow-sm"
                  : "bg-white text-ink-soft hover:bg-soft border border-line"
              }`}
            >
              Areas We Serve ({areaCount})
            </button>
            <button
              onClick={() => setActiveTab("blog")}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "blog"
                  ? "bg-navy text-white shadow-sm"
                  : "bg-white text-ink-soft hover:bg-soft border border-line"
              }`}
            >
              Guides & Blog ({blogCount})
            </button>
          </div>
        )}

        {/* Results List */}
        {searchTerm.trim() === "" ? (
          <div className="bg-white rounded-2xl p-8 border border-line shadow-sm">
            <h2 className="text-lg font-bold text-navy mb-4">Popular Topics to Search:</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Smart Home Automation",
                "CCTV Installation",
                "AC Repair & Cleaning",
                "Dubai Marina",
                "Downtown Dubai",
                "Mesh Wi-Fi Installation",
                "Electrical DB Box",
                "Plumbing Services",
                "Annual Maintenance Contract",
              ].map((topic) => (
                <button
                  key={topic}
                  onClick={() => setSearchTerm(topic)}
                  className="flex items-center gap-2 p-3 text-left rounded-xl bg-soft hover:bg-navy/10 hover:text-navy transition-colors text-sm font-medium text-ink cursor-pointer"
                >
                  <HiOutlineMagnifyingGlass className="h-4 w-4 text-navy/60 shrink-0" />
                  <span>{topic}</span>
                </button>
              ))}
            </div>
          </div>
        ) : filteredResults.length > 0 ? (
          <div className="space-y-4">
            {filteredResults.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group block bg-white rounded-2xl p-5 md:p-6 border border-line shadow-xs hover:shadow-md hover:border-navy/30 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        item.type === "service"
                          ? "bg-navy/10 text-navy"
                          : item.type === "area"
                          ? "bg-green/10 text-green-dark"
                          : "bg-gold/15 text-gold"
                      }`}
                    >
                      {item.type === "service" && <HiOutlineWrenchScrewdriver className="h-5 w-5" />}
                      {item.type === "area" && <HiOutlineMapPin className="h-5 w-5" />}
                      {item.type === "blog" && <HiOutlineDocumentText className="h-5 w-5" />}
                    </span>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-bold text-navy group-hover:text-green-dark transition-colors">
                          {item.title}
                        </h3>
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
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

                      {item.tagline && (
                        <p className="text-xs font-semibold text-ink-mute mt-1">{item.tagline}</p>
                      )}

                      <p className="text-sm text-ink-soft mt-2 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:flex items-center self-center text-navy group-hover:translate-x-1 transition-transform">
                    <HiOutlineArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 border border-line text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-soft text-ink-mute mb-4">
              <HiOutlineMagnifyingGlass className="h-7 w-7" />
            </div>
            <h2 className="text-xl font-bold text-navy">No results found for &ldquo;{searchTerm}&rdquo;</h2>
            <p className="mt-2 text-ink-soft text-sm max-w-md mx-auto">
              We couldn&apos;t find any exact matches. Need custom work or have a specific requirement in Dubai? Contact our team directly!
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=Hi%20Homzcare,%20I%20have%20an%20inquiry%20regarding:%20${encodeURIComponent(
                  searchTerm
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FaWhatsapp className="h-4 w-4" /> WhatsApp Us Now
              </a>
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="btn btn-outline"
              >
                <HiOutlinePhone className="h-4 w-4" /> Call {siteConfig.phone.primaryDisplay}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
