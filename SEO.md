# Homzcare SEO plan

Last checked: 25 December 2026. Nobody can guarantee first place on Google. This file
covers what the site already does, what only the owner can do, and which searches each
page is built to win.

## 1. Before anything else: put the site online

`homzcare.ae` still shows the registrar's "This domain is registered with Tasjeel.ae" page
and has no valid security certificate. Google cannot rank the site until this is done.

- [x] Update Next.js to a version without known security holes (16.5.3, 25 December 2026).
      Run `npm audit --omit=dev` again just before launch
- [ ] Host the site and point both `homzcare.ae` and `www.homzcare.ae` at it, with HTTPS
- [ ] Make `homzcare.ae` redirect permanently to `https://www.homzcare.ae`
- [ ] Before launch, check that every subdomain (such as webmail) works over HTTPS. The
      `Strict-Transport-Security` header in `next.config.ts` forces HTTPS on all of them
- [ ] Open `https://www.homzcare.ae/robots.txt` and `/sitemap.xml` and check they load

## 2. Facts to confirm before launch

These appear on the site. If one is not true, change it: false claims can break UAE
consumer rules and get a Google Business Profile suspended.

- [ ] "4.9 out of 5 stars on Google" and "120+ verified reviews" (home page, share image)
- [ ] The six customer reviews, with names (`src/components/CustomerReviews.tsx`)
- [ ] "DEWA and SIRA licensed crew" (`src/components/HowItWorksSteps.tsx`). Installing CCTV
      in Dubai needs SIRA approval
- [ ] "DED-licensed" (now called DET)
- [ ] The areas: the areas page lists 16, other pages say six
- [ ] The team section shows Mr. Rizwan Nasir five times with five job titles
- [ ] Article dates (January to May 2025)

## 3. "Near me" searches

These show Google Maps results first, and they come from a Google Business Profile, not
from the website. Google ranks them by relevance, distance and how well known you are.

- [ ] Create and verify a Google Business Profile, using the exact name on the trade licence
- [ ] Choose the closest main category (for example "Air conditioning contractor" or
      "Property maintenance") and add the other services as extra categories
- [ ] Use the same name, address and phone as the site: Office No. 1425, Tamani Arts,
      Business Bay, Dubai, +971 4 566 2215
- [ ] Add real photos of the team, vans and finished jobs
- [ ] Ask every customer for an honest review. Never buy reviews or offer anything for them
- [ ] Also claim Bing Places and Apple Business Connect

## 4. After launch

- [ ] Google Search Console: verify, submit the sitemap, set `NEXT_PUBLIC_GSC_VERIFICATION`
- [ ] Bing Webmaster Tools (also feeds Copilot): set `NEXT_PUBLIC_BING_VERIFICATION`
- [ ] Google Analytics: set `NEXT_PUBLIC_GA_MEASUREMENT_ID`. It only loads after a visitor
      accepts cookies
- [ ] Official social profiles: set `NEXT_PUBLIC_SAME_AS_URLS`
- [ ] Optional: set `INDEXNOW_KEY` and `INDEXNOW_ADMIN_SECRET` so Bing hears about new pages

## 5. Which page targets which search

| Search | Page |
| --- | --- |
| homzcare, homzcare dubai | `/` |
| villa maintenance company Dubai | `/` and `/services` |
| CCTV installation Dubai villa | `/services/cctv-surveillance` |
| smart lighting Dubai | `/services/smart-lighting` |
| smart door lock installation Dubai | `/services/access-control` |
| home automation Dubai | `/services/home-automation` |
| villa AC maintenance Dubai, duct cleaning | `/services/ac-energy-management` |
| home cinema installation Dubai | `/services/audio-video-solutions` |
| villa AMC Dubai, 24/7 handyman | `/services/maintenance-support` |
| how to choose a CCTV system for a villa | `/blog/how-to-choose-cctv-system-dubai-villa` |
| home maintenance checklist UAE | `/blog/annual-home-maintenance-checklist-uae` |
| smart home upgrades that add value | `/blog/smart-home-upgrades-that-add-value` |
| fix Wi-Fi dead zones in a villa | `/blog/wifi-dead-zones-dubai-villas` |
| AC maintenance before summer | `/blog/ac-maintenance-before-summer-dubai` |
| hiring a handyman in Dubai | `/blog/what-to-look-for-hiring-handyman-dubai` |
| villa water tank cleaning Dubai | `/blog/villa-water-tank-cleaning-guide-dubai` |
| DEWA electrical safety, DB board tripping | `/blog/dewa-electrical-safety-db-guide-dubai` |
| villa painting Dubai | `/blog/villa-painting-weatherproofing-guide-dubai` |

### Services with no page of their own

People search for each of these separately, but today they share one Maintenance & Support
page: plumbing, electrical, deep cleaning, water tank cleaning, painting, handyman. Give
each one its own page, with real prices, real job photos and answers to real questions.

Add area pages (such as "AC maintenance Palm Jumeirah") only where there are real local
jobs to show. Google treats copies of one page with the area name swapped as spam.

## 6. Checking progress

- Weekly: Search Console errors, and pages ranked 8 to 20 (improve these first)
- Monthly: ask ChatGPT, Gemini, Perplexity and Copilot the same 25 buyer questions, and
  note whether Homzcare is mentioned
- New pages take days to appear and usually months to climb
