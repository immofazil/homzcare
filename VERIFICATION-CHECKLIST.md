# Reusable Website Verification Checklist (Build, UI, Markup, SEO & GEO)

Use this checklist as a pre-release verification gate for web applications before shipping to production.

---

## 1. Build, Typecheck & Lint Checks

- [ ] **TypeScript compilation passes with zero errors**: Run `npm run typecheck` (`tsc --noEmit`).
- [ ] **ESLint passes with zero errors**: Run `npm run lint` (`eslint .`). Address `react-hooks/*`, accessibility (`jsx-a11y`), and Next.js rule violations rather than suppressing them.
- [ ] **Production build succeeds cleanly**: Run `npm run build` (`next build` or framework equivalent) and verify static/dynamic route generation completes with exit code `0`.
- [ ] **Production server smoke check**: Start the production server (`npm run start`) and confirm all primary and secondary routes return HTTP `200` (and custom `404` handles unknown paths).
- [ ] **Zero console or hydration errors**: Inspect browser DevTools console on initial load and navigation across desktop and mobile viewports.

---

## 2. Visual, Viewport & Anti-AI UI Checks

- [ ] **Hero height strictly below `100vh`**: Verify computed hero `<section>` height is `< window.innerHeight` on both desktop (e.g., `1440x900`) and mobile (e.g., `375x812`, `375x667`) viewports without clipping primary headlines or CTAs.
- [ ] **No decorative punctuation ornaments**: Confirm zero decorative `/`, `//`, `|`, `•`, `·`, `&middot;`, `&bull;`, `★`, `➔`, `✓` glyphs are used as dividers, kickers, or UI chrome (use semantic spacing, borders, or crisp vector SVG icons).
- [ ] **No emojis in UI chrome or content**: Replace any structural or decorative emojis with consistent vector icons (e.g., Heroicons, Phosphor, or custom SVG).
- [ ] **No generic AI layout clichés**:
  - Remove redundant uppercase eyebrow kickers stacked above headings.
  - Avoid rainbow saturated card palettes, skewed/tilted card grids, gradient text, glassmorphic pill clutter, dot-matrix/hazard-stripe backgrounds, or mask-cutout approximations.
  - Verify authentic, non-duplicated names, copy, and photography.
- [ ] **Color contrast & visual hierarchy**: Confirm body text contrast `>= 4.5:1`, large text/UI elements `>= 3:1`, clean spacing rhythm, and no horizontal overflow (`scrollWidth <= innerWidth`) at `375px`, `768px`, `1024px`, and `1440px`.
- [ ] **Header, navigation & footer integrity**: Confirm sticky header links, mobile menu drawer, and footer columns remain intact, aligned, and functional across every route.

---

## 3. Markup, Accessibility & Internal Link / Asset Checks

- [ ] **Exactly one `<h1>` per page**: Audit rendered DOM on every route; ensure no eyebrow labels use `<h1>` and heading levels descend logically (`<h1>` -> `<h2>` -> `<h3>`).
- [ ] **No nested landmark elements**: Verify zero nested `<main>` tags (only one `<main>` per rendered page) and unique `<nav aria-label="...">` labels when multiple navs exist.
- [ ] **Zero broken internal links**: Crawl or inspect every `<a href>` / `<Link href>` across all rendered pages; confirm internal targets resolve to valid routes or existing `#id` anchors on the page.
- [ ] **Zero broken images or missing public assets**: Verify every `<img src>`, `og:image`, `twitter:image`, favicon, and manifest icon exists in `public/` or returns HTTP `200` with non-zero dimensions and valid `alt` text.
- [ ] **Form & action accessibility**: Confirm every form control has an associated `<label>`, clear inline validation (`role="alert"`), keyboard focus states, and working `tel:` / `https://wa.me/` / `mailto:` links.
- [ ] **Skip link & keyboard navigation**: Verify keyboard `Tab` focus order is logical, focus rings are visible, and a skip-to-content link targets `#main`.

---

## 4. Technical SEO & Crawl / Indexability Checks

- [ ] **Unique, clean `<title>` on every page**: Confirm `50–65` characters, primary topic near the start, no duplicated brand suffix from `title.template`, and no decorative separators.
- [ ] **Unique `<meta name="description">` on every page**: Confirm `120–160` characters, factual summary, and clear user intent match.
- [ ] **Canonical URL (`<link rel="canonical">`)**: Present and self-referencing on every indexable page and search utility page.
- [ ] **Open Graph & Twitter tags**: Present on every page (`og:title`, `og:description`, `og:url`, `og:type`, `og:image`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`) pointing to a valid `1200x630` image asset.
- [ ] **Valid `robots.txt`**: Generated via `robots.ts` or static file; allows crawlable routes, disallows `/api/` and private utility routes (e.g., `/thank-you`), and declares the full `sitemap.xml` URL.
- [ ] **Valid `sitemap.xml`**: Lists all indexable static and dynamic routes with valid `lastModified` dates; excludes `noindex` utility pages (such as `/search` and `/thank-you`) so sitemap and robots meta directives never contradict each other.
- [ ] **Intentional `noindex` directives**: Utility/confirmation/search pages carry `robots: { index: false, follow: true }` (for `/search`) or `robots: { index: false, follow: false }` (for `/thank-you`).
- [ ] **Font & asset loading performance**: Self-host or load fonts cleanly via `next/font` without redundant external `<link>` or CSS `@import` requests.

---

## 5. GEO (Generative Engine Optimization) Checks

- [ ] **Valid JSON-LD structured data on every page**: Parse all `<script type="application/ld+json">` blocks with `JSON.parse()` and verify valid Schema.org types (`Organization`, `LocalBusiness` / `HomeAndConstructionBusiness`, `Service`, `FAQPage`, `BreadcrumbList`, `BlogPosting`).
- [ ] **Strict `AggregateRating` scoping**: Only include `aggregateRating` on pages where the exact matching rating value and review count are visibly rendered on-screen (e.g., homepage reviews section).
- [ ] **Consistent NAP & brand entity signals**: Verify exact Business Name, Street Address, City, Country, Telephone, Email, Hours, and `areaServed` match across visible footer/contact sections, JSON-LD, and `llms.txt` — with zero unintended brand-name typos.
- [ ] **`public/llms.txt` present and up to date**: Provide concise, structured plain-text / Markdown facts covering company identity, core services, service areas, pricing ranges, ratings, and direct contact endpoints for AI crawlers and assistants.
- [ ] **Factual, answer-first copy & entity coverage**: Ensure every service and landing page states what the business does, where it operates (specific neighborhoods/cities), and transparent scope/pricing in clear declarative sentences without marketing fluff.
- [ ] **Structured Q&A pairs**: Include real customer questions and concise factual answers in visible FAQ sections backed by `FAQPage` JSON-LD on key service and guide pages.
