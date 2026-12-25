import { services, areas, type Service, type Area } from "@/lib/data";
import { blogPosts } from "@/lib/blog-posts";
import { searchPosts, searchWords, wordPattern, type BlogSearchResult } from "@/lib/blog-search";

export interface SiteSearchResults {
  services: Service[];
  areas: Area[];
  guides: BlogSearchResult[];
  /** True when the search names a place, so areas are listed before services. */
  areasFirst: boolean;
}

/** Drops symbols, so "AC Repair & Cleaning" searches its three words. */
export function cleanQuery(term: string): string {
  return term.replace(/[^\p{L}\p{N}\s]/gu, " ").trim();
}

/** Items containing every word, with matches in the name listed first. */
function rankByWords<T>(
  items: T[],
  words: string[],
  getName: (item: T) => string,
  getText: (item: T) => string
): T[] {
  const nameHits = (item: T) => words.filter((w) => wordPattern(w).test(getName(item))).length;
  return items
    .filter((item) => words.every((w) => wordPattern(w).test(`${getName(item)} ${getText(item)}`)))
    .sort((a, b) => nameHits(b) - nameHits(a));
}

/** The search behind both the search page and the header dropdown. */
export function searchSite(term: string): SiteSearchResults {
  const query = cleanQuery(term);
  const words = searchWords(query);
  if (words.length === 0) return { services: [], areas: [], guides: [], areasFirst: false };

  const isNamed = (name: string) => words.every((w) => wordPattern(w).test(name));
  const titleHits = (title: string) => words.filter((w) => wordPattern(w).test(title)).length;

  return {
    areasFirst: areas.some((a) => isNamed(a.name)) && !services.some((s) => isNamed(s.shortName)),
    services: rankByWords(
      services,
      words,
      (s) => s.shortName,
      (s) => [s.name, s.tagline, s.description, ...s.keywords, ...s.included].join(" ")
    ),
    areas: rankByWords(
      areas,
      words,
      (a) => a.name,
      (a) => [a.description, a.landmark, ...a.nearby, ...a.propertyTypes].join(" ")
    ),
    guides: searchPosts(blogPosts, query).sort(
      (a, b) =>
        titleHits(b.post.title) - titleHits(a.post.title) || b.matches.length - a.matches.length
    ),
  };
}
