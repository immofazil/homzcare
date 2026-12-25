import type { BlogPost } from "@/lib/blog-posts";

export interface Passage {
  /** Position in the article, used to link straight to this passage. */
  index: number;
  /** Human-readable place in the article, such as a section heading. */
  where: string;
  text: string;
  /** Text to look for on the article page when it differs from `text`. */
  target?: string;
}

export interface BlogSearchResult {
  post: BlogPost;
  matches: Passage[];
}

/** Every searchable piece of an article, in the order it appears on the page. */
export function articlePassages(post: BlogPost): Passage[] {
  const list: Omit<Passage, "index">[] = [
    { where: "Title", text: post.title },
    { where: "Introduction", text: post.subtitle ?? "" },
    { where: "Category", text: post.category },
    { where: "Introduction", text: post.excerpt },
    ...post.keyTakeaways.map((text) => ({ where: "Key takeaways", text })),
    ...post.specifications.map((s) => ({
      where: "Dubai service standards at a glance",
      text: `${s.label}: ${s.value}`,
      target: s.value,
    })),
    ...post.content.flatMap((section) =>
      [
        section.h2,
        section.h3 ?? "",
        ...section.paragraphs,
        ...(section.listItems ?? []),
        section.internalLink?.text ?? "",
      ].map((text) => ({ where: section.h2, text }))
    ),
    { where: "Photo caption", text: post.inlineImage?.caption ?? "" },
    { where: "Quote", text: post.pullQuote?.quote ?? "" },
    { where: post.proTip?.title ?? "", text: post.proTip?.title ?? "" },
    { where: post.proTip?.title ?? "", text: post.proTip?.text ?? "" },
    ...post.faqs.flatMap((faq) => [
      { where: "Frequently asked questions", text: faq.q },
      { where: "Frequently asked questions", text: faq.a },
    ]),
  ];

  return list
    .filter((passage) => passage.text)
    .map((passage, index) => ({ ...passage, index }));
}

export function searchWords(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

/**
 * Matches from the start of a word, so "sand" finds "sanding".
 * One and two letter words must match whole, so "ac" does not find "access".
 */
export function wordPattern(word: string): RegExp {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const end = word.length <= 2 ? "(?![a-z0-9])" : "";
  return new RegExp(`(?<![a-z0-9])${escaped}${end}`, "gi");
}

/** Start and end offsets of every matched word, in order and without overlaps. */
export function findRanges(text: string, words: string[]): [number, number][] {
  const found = words
    .flatMap((word) =>
      [...text.matchAll(wordPattern(word))].map((m): [number, number] => [
        m.index,
        m.index + m[0].length,
      ])
    )
    .sort((a, b) => a[0] - b[0] || b[1] - a[1]);

  return found.filter((range, i) => i === 0 || range[0] >= Math.max(...found.slice(0, i).map((r) => r[1])));
}

/** Articles where at least one passage contains every searched word. */
export function searchPosts(posts: BlogPost[], query: string): BlogSearchResult[] {
  const words = searchWords(query);
  if (words.length === 0) return [];
  return posts
    .map((post) => ({
      post,
      matches: articlePassages(post).filter((passage) =>
        words.every((word) => wordPattern(word).test(passage.text))
      ),
    }))
    .filter((result) => result.matches.length > 0);
}

/** Shortens long passages to the part around the first matched word. */
export function snippetAround(text: string, words: string[]): string {
  const MAX = 170;
  if (text.length <= MAX) return text;
  const first = findRanges(text, words)[0]?.[0] ?? 0;
  let start = Math.max(0, first - 70);
  let end = Math.min(text.length, start + MAX);
  if (start > 0) start = text.indexOf(" ", start) + 1;
  if (end < text.length) end = text.lastIndexOf(" ", end);
  return `${start > 0 ? "… " : ""}${text.slice(start, end)}${end < text.length ? " …" : ""}`;
}
