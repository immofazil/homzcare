# Homzcare — Design System & Brand Direction (`DESIGN.md`)

## Identity & Audience
- **Brand:** Homzcare (HomeCare Dubai)
- **Domain:** Licensed residential maintenance, AC servicing, deep villa cleaning, and smart home engineering exclusively for private Dubai villa communities (Dubai Springs, Jumeirah Golf Estates, Jumeirah Beach Residence, Dubai Hills Estate, Al Barsha Villas, and Palm Jumeirah).
- **Audience:** Private villa homeowners and family property managers in Dubai who want direct engineering accountability, fixed upfront AED pricing in writing, surface protection, and rapid WhatsApp/phone dispatch without call-center friction.
- **Personality & Mood:** Architectural, accountable, direct, high-craft editorial. Reads like a trusted licensed Dubai villa engineering firm, never like a Silicon Valley AI SaaS startup or generic template directory.
- **Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 1`

## Measured CSS Tokens (`:root`)

```css
:root {
  /* Core Surfaces & Brand Palette (2 core + neutrals + 1 emerald accent) */
  --color-navy-deep: #10254D;
  --color-navy: #1B3A6B;
  --color-navy-dark: #142A4F;
  --color-green: #1F7A35;
  --color-green-dark: #18612A;
  --color-emerald-on-dark: #34D399;

  /* Section Band Surfaces */
  --surface-white: #FFFFFF;
  --surface-cool-tint: #F4F7FC;
  --surface-ice-band: #EEF3F9;
  --surface-sky-poster: #C2DCF5;
  --surface-review-band: #DCE8F6;
  --surface-offwhite-card: #F9F9F6;

  /* Foreground Ink & Verified Contrast Pairs */
  --color-ink: #111827;
  --color-ink-body: #3B4454;
  --color-ink-mute: #59606C;
  --color-hairline: rgba(16, 37, 77, 0.14);

  /* Typography */
  --font-heading: "Montserrat", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-plex: "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-display: "Fraunces", Georgia, serif;
  --font-rating: "Bodoni Moda", Georgia, serif;
  --font-cursive: "Dancing Script", Georgia, cursive;

  /* Radii & Layout */
  --radius-card: 16px;
  --radius-control: 12px;
  --container-max: 1280px;
}
```

## Verified WCAG 2.x Contrast Pairs
- `#10254D` on `#FFFFFF`: `15.07:1` (AAA)
- `#10254D` on `#F4F7FC`: `14.03:1` (AAA)
- `#3B4454` on `#FFFFFF`: `9.81:1` (AAA)
- `#3B4454` on `#F4F7FC`: `9.14:1` (AAA)
- `#1F7A35` on `#FFFFFF`: `5.39:1` (AA)
- `#1F7A35` on `#F4F7FC`: `5.02:1` (AA)
- `#FFFFFF` on `#1F7A35`: `5.39:1` (AA)
- `#FFFFFF` on `#18612A`: `7.55:1` (AAA)
- `#FFFFFF` on `#10254D`: `15.07:1` (AAA)

## Typography Voices
- **Structural Headings (`Montserrat`, 700–900):** Confident, tight tracking (`-0.015em` to `-0.03em`), sentence case for subheadings, zero eyebrow kickers above headings.
- **Operational Body & Editorial Proof (`IBM Plex Sans`, 400–500):** Clear, grounded human prose (`15px–16px`, line-height `1.6–1.68`) for customer quotes, process explanations, and technical guidance.
- **Hero Accents Only:** `Dancing Script` strictly for the hero word *Smarter*; `Bodoni Moda` bold italic strictly for the hero `4.9` rating figure.

## Composition & Rhythm Rules (`RHYTHM 3`)
- **Vary section geometry across the page:** Never stack consecutive 3- or 4-column card grids back-to-back. Balance card-based showcases (Customer Reviews, Services Carousel, Why Us Poster, Technical Journal) with open unboxed asymmetric editorial splits (e.g. 12-column sticky left brief + right hairline-divided rows) and interactive horizontal media (Accordion Gallery).
- **Alternating flat surfaces without divider lines:** Separate sections through clean background shifts (`#10254D` → `#DCE8F6` → `#FFFFFF` → `#C2DCF5` → `#FFFFFF` → `#F4F7FC` → `#FFFFFF` → `#EEF3F9`) rather than full-width `<hr>` borders.
- **Copy voice:** Plain, spoken homeowner English naming concrete Dubai villa realities (WhatsApp photo dispatch, fixed written AED quote before tools touch the unit, floor covers, DEWA/SIRA technicians, 14-day workmanship warranty). Zero em dashes, zero centered dots, zero decorative slashes, zero emojis, zero corporate nominalizations.
