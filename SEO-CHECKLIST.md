# SEO Checklist for Homzcare

## On-Page SEO (every page)

- [x] Unique `<title>` tag (50-60 chars, primary keyword near the start)
- [x] Unique meta description (150-160 chars, includes a CTA)
- [x] One H1 per page
- [x] Logical H2/H3 hierarchy
- [x] Internal links between related pages (service <-> location <-> blog)
- [x] Image alt text on every image (decorative images use empty alt)
- [x] Canonical URL on every page (`alternates.canonical`)
- [x] Open Graph + Twitter Card meta tags
- [x] Structured data: Organization, LocalBusiness, Service, FAQPage, BreadcrumbList, Article
- [x] Mobile responsive
- [x] HTTPS enforced (handled by host)
- [x] 404 custom error page (`src/app/not-found.tsx`)

## Technical SEO

- [x] `sitemap.xml` auto-generated from `src/app/sitemap.ts`
- [x] `robots.txt` auto-generated from `src/app/robots.ts`
- [x] LocalBusiness schema with full NAP, hours, geo, areaServed
- [x] hreflang scaffold (en-AE primary; Arabic-ready via locale routes if added)
- [x] Page weight: light CSS, system fonts fallback, no heavy client JS
- [x] Core Web Vitals: preconnect to Google Fonts, no blocking resources
- [x] Lazy-loaded map iframes (`loading="lazy"`)
- [x] SVG favicon and logo (no raster logos)
- [x] Compressed images (hero from Unsplash with `auto=format&q=80`)

## Local SEO

- [x] NAP consistent across site: "Homzcare Smart Home Technical Services, Office No. 1626, Tamani Business Bay, Dubai, UAE, +9714 5662215"
- [x] Embedded Google Map on `/contact` and each `/areas-we-serve/[slug]`
- [x] Dedicated pages for each service area (9 location pages)
- [x] LocalBusiness `areaServed` lists all 10 Dubai communities
- [ ] Google Business Profile setup guide (provided in operations doc)

## AI Search / AEO / GEO

- [x] Answer-first content structure on every service page (2-3 sentence intro)
- [x] FAQ blocks on every service page using FAQPage schema
- [x] Authoritative, fact-based content with prices, brands, and process details
- [x] Clear entity definitions: CCTV, AMC, NVR, DEWA, smart home, mesh Wi-Fi
- [x] `llms.txt` at the site root with full company, services, pricing, NAP
- [x] Semantic HTML with proper landmarks
- [x] About page with strong entity signals (location, NAP, hours, services)
- [ ] Bing Webmaster Tools: configure after launch (search console for Bing)
- [ ] Apple Smart App Banner: not required (no app yet)

## Conversion Optimization

- [x] Sticky header with phone number and "Get Quote" button
- [x] Floating WhatsApp button (bottom right, all devices)
- [x] Floating "Call Now" button on mobile (bottom left)
- [x] Exit-intent popup (desktop only, dismissable, session-stored)
- [x] Browser auto-fill support on all forms
- [x] Trust badges near every form (Licensed, Insured, 24/7, Same-Day)
- [x] Social proof (testimonials, rating) on every service page

## Analytics & Tracking (post-launch setup)

- [ ] Google Analytics 4: add `NEXT_PUBLIC_GA_MEASUREMENT_ID` and `<Script>` in layout
- [ ] Google Tag Manager: add `NEXT_PUBLIC_GTM_ID` and GTM snippet
- [ ] Google Search Console: submit sitemap at `/sitemap.xml`
- [ ] Bing Webmaster Tools: submit sitemap
- [ ] Microsoft Clarity: add free heatmap tracking
- [ ] Call tracking number: optional, for paid ad campaigns

## Accessibility (WCAG 2.1 AA)

- [x] Skip-to-content link
- [x] Keyboard navigation on all interactive elements
- [x] Sufficient color contrast (navy + white = 11.4:1, green + white = 3.7:1, used with text-bold)
- [x] Form labels associated with inputs
- [x] Alt text on every image
- [x] Visible focus indicators (Tailwind default + brand color on inputs)
- [x] `aria-label` on icon-only buttons (call, WhatsApp, social)
- [x] `<nav aria-label="Main">` and other semantic roles
