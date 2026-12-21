# SEO & GEO Checklist for Homzcare

## On-Page SEO (every page)

- [x] Unique `<title>` tag via `layout.tsx` `title.template = "%s | Homzcare"` (no duplicated brand suffixes)
- [x] Unique `<meta name="description">` on every page
- [x] Strictly one `<h1>` per page (all secondary headings use `<h2>`/`<h3>`)
- [x] Logical `<h2>`/`<h3>` hierarchy and zero nested `<main>` landmarks
- [x] Internal links between related pages (homepage <-> services <-> service detail <-> areas <-> blog)
- [x] Descriptive `alt` text on every meaningful image (decorative overlays use `aria-hidden="true"`)
- [x] Canonical URL on every page (`alternates.canonical`)
- [x] Explicit Open Graph + Twitter Card meta tags on every page with valid `public/og-image.jpg` (1200x630)
- [x] Structured data: `Organization`, `LocalBusiness` + `HomeAndConstructionBusiness`, `Service`, `FAQPage`, `BreadcrumbList`, `BlogPosting`
- [x] Mobile responsive across `375px`, `768px`, `1024px`, and `1440px` viewports with hero height `< 100vh`
- [x] HTTPS enforced (handled by host)
- [x] Custom 404 page (`src/app/not-found.tsx`)

## Technical SEO

- [x] `sitemap.xml` auto-generated from `src/app/sitemap.ts` (includes `/`, `/about`, `/services`, `/areas-we-serve`, `/contact`, `/blog`, `/privacy-policy`, `/terms-conditions`, 7 `/services/[slug]` pages, and 6 `/blog/[slug]` pages; excludes `/search` and `/thank-you`)
- [x] `robots.txt` auto-generated from `src/app/robots.ts` (allows `/`, disallows `/api/` and `/thank-you`, points to `https://www.homzcare.ae/sitemap.xml`)
- [x] `/search` configured with `robots: { index: false, follow: true }` and `alternates.canonical: "/search"`
- [x] `/thank-you` configured with `robots: { index: false, follow: false }`
- [x] `LocalBusiness` schema with full NAP, hours, geo coordinates, `knowsAbout`, and `areaServed`
- [x] Fonts loaded cleanly via `next/font/google` (`Montserrat`, `Fraunces`, `IBM Plex Sans`) without redundant external font `<link>` or CSS `@import` calls
- [x] Lazy-loaded map iframe (`loading="lazy"`) on `/contact`
- [x] SVG favicon and logo (`public/favicon.svg`, `public/logo.svg`) plus PNG touch/browser icons

## Local SEO

- [x] NAP consistent across site: `Homzcare Smart Home Technical Services, Office No. 1425, Tamani Arts, Business Bay, Dubai, UAE, +971 4 566 2215`
- [x] Embedded Google Map on `/contact`
- [x] All 11 major Dubai communities listed on `/areas-we-serve` and in `LocalBusiness.areaServed` (including **Palm Jumeirah**, **Dubai Springs**, Dubai Marina, Downtown Dubai, Business Bay, JBR, JLT, Al Barsha, Dubai Hills Estate, Bur Dubai, and Deira)
- [x] Core local discovery entities explicitly covered across pages: **AC maintenance & duct cleaning**, **residential & deep cleaning**, **smart home automation**, **CCTV surveillance**, and **24/7 MEP maintenance** under **Homzcare / HomeCare Dubai** (zero occurrences of `"Homestar"`)
- [ ] Google Business Profile verification & citation sync (post-launch operations)

## AI Search / AEO / GEO

- [x] Answer-first factual copy across homepage, `/services`, `/services/[slug]`, `/areas-we-serve`, `/about`, and `/blog`
- [x] FAQ blocks with matching `FAQPage` JSON-LD on service detail and blog article pages
- [x] `AggregateRating` (`4.9` out of 5 across `120` reviews) scoped strictly to `/` where the visible `CustomerReviews` section (`4.9` stars, `120+` verified Dubai reviews, 3 distinct reviews) renders
- [x] `public/llms.txt` at site root with company entity facts, cleaning & AC maintenance scope, Palm Jumeirah & Dubai Springs coverage, pricing ranges, and NAP
- [x] Clean semantic HTML landmarks without nested `<main>` or decorative glyphs/slashes/dots

## Conversion & Accessibility

- [x] Sticky header with phone link and "Get Quote" CTA
- [x] Homepage `#contact` simplified to direct WhatsApp (`https://wa.me/971509172163`) and telephone (`tel:+97145662215`) actions with zero emojis
- [x] Dedicated `/contact` inquiry form and `/services/[slug]` survey form remain functional with rate limiting and accessible inline validation
- [x] Floating WhatsApp button (bottom right) and mobile Call button (bottom left)
- [x] Keyboard navigation, skip-to-content link, associated form `<label>`s, and `aria-label` on icon-only buttons

## Analytics & Tracking (post-launch setup)

- [ ] Google Analytics 4: add `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- [ ] Google Search Console: submit `https://www.homzcare.ae/sitemap.xml`
- [ ] Bing Webmaster Tools: submit `https://www.homzcare.ae/sitemap.xml`
