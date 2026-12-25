"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { HiOutlineArrowRight, HiOutlineMagnifyingGlass, HiOutlineXMark } from "react-icons/hi2";
import { services, type Service, type Area } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";
import { cleanQuery, searchSite } from "@/lib/site-search";
import { SERVICE_CARD_IMAGES } from "@/components/ServicesCarousel";
import { BlogSearchResultCard } from "@/components/blog/BlogSearchResultCard";

type ResultType = "all" | "service" | "area" | "blog";

const GUIDES_PREVIEW = 3;

const POPULAR_TOPICS = [
  "AC Repair & Cleaning",
  "Villa Deep Cleaning",
  "Annual Maintenance Contract",
  "Dubai Springs",
  "Jumeirah Golf Estates",
  "Jumeirah Beach Residence",
  "Dubai Hills Estate",
  "Al Barsha Villas",
  "Palm Jumeirah",
];

function ServiceResult({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group grid grid-cols-[112px_minmax(0,1fr)] sm:grid-cols-[168px_minmax(0,1fr)] overflow-hidden rounded-2xl border border-[#10254D]/10 bg-white transition-shadow duration-300 hover:shadow-[0_18px_36px_-18px_rgba(16,37,77,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D]"
    >
      <span className="relative block min-h-[150px] bg-[#C2DCF5]">
        <Image
          src={SERVICE_CARD_IMAGES[service.slug] ?? "/generated/hero-services.jpg"}
          alt={`${service.shortName} in Dubai`}
          fill
          sizes="(max-width: 640px) 112px, 168px"
          className="object-cover object-center"
        />
      </span>
      <span className="flex flex-col p-4 sm:p-5">
        <h3 className="text-[17px] sm:text-[19px] font-bold font-heading leading-[1.25] text-[#10254D] group-hover:text-[#1F7A35] transition-colors">
          {service.shortName}
        </h3>
        <span className="mt-2 text-[14px] leading-[1.55] text-[#334155]">{service.tagline}</span>
        <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F7A35]">
          View service
          <HiOutlineArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </span>
    </Link>
  );
}

function AreaResult({ area }: { area: Area }) {
  return (
    <Link
      href="/areas-we-serve"
      className="group flex flex-col rounded-2xl bg-white p-5 transition-shadow duration-300 hover:shadow-[0_18px_36px_-18px_rgba(16,37,77,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D]"
    >
      <h3 className="text-[17px] font-bold font-heading leading-snug text-[#10254D] group-hover:text-[#1F7A35] transition-colors">
        {area.name}
      </h3>
      <p className="mt-2 text-[14px] leading-[1.6] text-[#334155]">{area.description}</p>
      <p className="mt-auto pt-3 text-[13px] text-[#475569]">Near {area.landmark}</p>
    </Link>
  );
}

function SectionHeading({ title, count }: { title: string; count: number }) {
  return (
    <h2 className="mb-5 sm:mb-6 text-2xl sm:text-[30px] font-bold font-heading tracking-[-0.02em] leading-tight text-[#10254D]">
      {title}
      <span className="ml-2.5 text-sm font-sans font-medium tracking-normal text-[#475569]">
        ({count})
      </span>
    </h2>
  );
}

export function SearchClient() {
  const urlQuery = useSearchParams().get("q") ?? "";
  const [seenUrlQuery, setSeenUrlQuery] = useState(urlQuery);
  const [savedQuery, setSavedQuery] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [activeTab, setActiveTab] = useState<ResultType>("all");

  // A new search from the header while already on this page
  if (urlQuery !== seenUrlQuery) {
    setSeenUrlQuery(urlQuery);
    // Skip address changes made by rememberSearch below
    if (urlQuery !== savedQuery) {
      setSavedQuery(null);
      setSearchTerm(urlQuery);
      setActiveTab("all");
    }
  }

  const query = cleanQuery(searchTerm);
  const {
    services: serviceResults,
    areas: areaResults,
    guides: guideResults,
    areasFirst,
  } = useMemo(() => searchSite(query), [query]);

  const total = serviceResults.length + areaResults.length + guideResults.length;
  const hasTerm = searchTerm.trim() !== "";
  const tabs: { id: ResultType; label: string; count: number }[] = [
    { id: "all", label: "All results", count: total },
    { id: "service", label: "Services", count: serviceResults.length },
    { id: "area", label: "Areas", count: areaResults.length },
    { id: "blog", label: "Guides", count: guideResults.length },
  ];
  // Fall back to everything when the chosen filter has no results for a new word
  const tab = tabs.find((t) => t.id === activeTab && t.count > 0)?.id ?? "all";
  const shows = (type: ResultType, count: number) => count > 0 && (tab === "all" || tab === type);
  const guides = tab === "all" ? guideResults.slice(0, GUIDES_PREVIEW) : guideResults;

  // Keep the word in the address, so Back returns to these results
  const rememberSearch = (value: string) => {
    const term = value.trim();
    if (term === (new URLSearchParams(window.location.search).get("q") ?? "")) return;
    setSavedQuery(term);
    window.history.replaceState(null, "", term ? `/search?q=${encodeURIComponent(term)}` : "/search");
  };

  const serviceSection = shows("service", serviceResults.length) && (
    <section className="container-x py-9 sm:py-12">
      <SectionHeading title="Services" count={serviceResults.length} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {serviceResults.map((service) => (
          <ServiceResult key={service.slug} service={service} />
        ))}
      </div>
    </section>
  );

  const areaSection = shows("area", areaResults.length) && (
    <section className={`bg-[#DCE8F6] py-10 sm:py-14 ${areasFirst || tab === "area" || serviceResults.length === 0 ? "mt-9 sm:mt-12" : ""}`}>
      <div className="container-x">
        <SectionHeading title="Areas we serve" count={areaResults.length} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {areaResults.map((area) => (
            <AreaResult key={area.slug} area={area} />
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Photo hero with the search box, matching the other main pages */}
      <section className="relative overflow-hidden bg-navy text-white py-12 sm:py-16">
        <div className="absolute inset-0">
          <Image
            src="/generated/hero-services.jpg"
            alt="Dubai villa services"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0C1F3E]/82 via-[#10254D]/80 to-[#091832]/92"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 container-x max-w-3xl mx-auto text-center">
          <h1 className="hero-reveal text-4xl sm:text-5xl font-bold font-heading tracking-tight leading-tight text-white">
            Search Homzcare
          </h1>
          <p className="hero-reveal anim-delay-100 mt-4 text-base sm:text-lg leading-relaxed text-slate-100/95">
            Find AC maintenance, residential cleaning, smart home services, Dubai area coverage, and maintenance guides.
          </p>

          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              rememberSearch(searchTerm);
              (document.activeElement as HTMLElement | null)?.blur();
            }}
            className="hero-reveal anim-delay-200 relative mt-7 max-w-2xl mx-auto"
          >
            <HiOutlineMagnifyingGlass
              className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#10254D]"
              aria-hidden="true"
            />
            <input
              type="text"
              enterKeyHint="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onBlur={() => rememberSearch(searchTerm)}
              placeholder="Service, area, or keyword"
              aria-label="Search services, areas, and guides"
              className="w-full h-14 rounded-full bg-white pl-13 pr-14 text-[16px] font-sans text-[#10254D] placeholder:text-[#64748B] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.5)] focus:outline-none focus:ring-4 focus:ring-[#C2DCF5]/60"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  rememberSearch("");
                  setActiveTab("all");
                }}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-full text-[#64748B] hover:text-[#10254D] cursor-pointer"
              >
                <HiOutlineXMark className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </form>
        </div>
      </section>

      {!hasTerm ? (
        <div className="container-x py-12 sm:py-16">
          <h2 className="text-2xl sm:text-[30px] font-bold font-heading tracking-[-0.02em] text-[#10254D]">
            Popular topics
          </h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {POPULAR_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => {
                  setSearchTerm(topic);
                  rememberSearch(topic);
                  setActiveTab("all");
                }}
                className="min-h-[44px] rounded-full bg-[#E8F2FC] px-5 text-[14px] font-medium text-[#10254D] hover:bg-[#C2DCF5] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D]"
              >
                {topic}
              </button>
            ))}
          </div>

          <h2 className="mt-12 sm:mt-14 mb-5 sm:mb-6 text-2xl sm:text-[30px] font-bold font-heading tracking-[-0.02em] text-[#10254D]">
            Browse services
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {services.map((service, idx) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`group relative flex items-end overflow-hidden rounded-2xl bg-[#0D203F] min-h-[150px] sm:min-h-[200px] p-4 sm:p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-2 ${
                  idx === 0 ? "col-span-2" : ""
                }`}
              >
                <Image
                  src={SERVICE_CARD_IMAGES[service.slug] ?? "/generated/hero-services.jpg"}
                  alt={`${service.shortName} in Dubai`}
                  fill
                  sizes={idx === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span
                  className="absolute inset-0 bg-gradient-to-t from-[#091830]/90 via-[#091830]/40 to-[#091830]/10"
                  aria-hidden="true"
                />
                <span className="relative text-[16px] sm:text-[18px] font-bold font-heading leading-snug text-white">
                  {service.shortName}
                </span>
              </Link>
            ))}
          </div>
        </div>
      ) : total > 0 ? (
        <>
          <div className="container-x pt-8 sm:pt-10">
            <div className="flex flex-wrap gap-2 sm:gap-2.5" role="group" aria-label="Filter results">
              {tabs
                .filter((t) => t.count > 0)
                .map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    aria-pressed={tab === t.id}
                    className={`min-h-[40px] rounded-full px-4 text-[13.5px] font-sans transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] focus-visible:ring-offset-2 ${
                      tab === t.id
                        ? "bg-[#10254D] text-white font-semibold"
                        : "bg-[#F3F5F8] text-[#334155] font-medium hover:bg-[#E7ECF3] hover:text-[#10254D]"
                    }`}
                  >
                    {t.label} ({t.count})
                  </button>
                ))}
            </div>
            <p role="status" className="sr-only">
              {total} results for {searchTerm}
            </p>
          </div>

          {areasFirst ? (
            <>
              {areaSection}
              {serviceSection}
            </>
          ) : (
            <>
              {serviceSection}
              {areaSection}
            </>
          )}

          {shows("blog", guideResults.length) && (
            <section className="container-x py-10 sm:py-14">
              <SectionHeading title="Guides" count={guideResults.length} />
              <div className="max-w-[920px] divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                {guides.map((result) => (
                  <BlogSearchResultCard key={result.post.slug} result={result} query={query} />
                ))}
              </div>
              {guides.length < guideResults.length && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("blog");
                    window.scrollTo({ top: 0 });
                  }}
                  className="btn mt-4 bg-[#10254D] text-white hover:bg-[#1B3A6B] cursor-pointer"
                >
                  Show all {guideResults.length} guides
                </button>
              )}
            </section>
          )}
        </>
      ) : (
        <div className="container-x py-12 sm:py-16">
          <div className="rounded-2xl bg-[#C2DCF5] px-6 py-12 sm:py-16 text-center">
            <h2 className="text-2xl sm:text-[30px] font-bold font-heading tracking-[-0.02em] leading-tight text-[#10254D] break-words">
              No results found for &ldquo;{searchTerm.trim()}&rdquo;
            </h2>
            <p className="mt-3 mx-auto max-w-md text-[15px] leading-relaxed text-[#1E293B]">
              We couldn&apos;t find any exact matches. Need custom work or have a specific requirement in Dubai? Contact our team directly!
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                  `Hi Homzcare, I have an inquiry regarding: ${searchTerm.trim()}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                WhatsApp Us Now
              </a>
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="btn bg-white text-[#10254D] hover:bg-[#F4F7FC] tabular-nums"
              >
                Call {siteConfig.phone.primaryDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
