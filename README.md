# Homzcare - Smart Home Technical Services

A modern, high-performance, and SEO-optimized web application for **Homzcare Smart Home Technical Services**, Dubai, UAE.

- **Website:** [https://www.homzcare.ae](https://www.homzcare.ae)
- **Tech Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4
- **What it includes:**
  - Pages for 7 services, 16 villa areas, 9 guides, about, contact and legal
  - One search behind both the header dropdown and `/search`, covering full article text
  - Google and AI search basics: sitemap, robots, structured business data, `llms.txt`
  - Cookie consent, with Google Analytics loading only after a visitor accepts
  - Visitors get in touch by phone, WhatsApp or email. There is no enquiry form and no database
- **SEO plan and launch steps:** [SEO.md](SEO.md)

---

## Getting Started

### Prerequisites
- Node.js 18.18+ or 20+
- npm, yarn, or pnpm

### Installation

```bash
# Clone repository
git clone https://github.com/immofazil/homzcare.git
cd homzcare

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Every setting is optional. `.env.example` lists them: Google Analytics, search engine verification, IndexNow and brand profile links.

---

## Project Structure

```
homzcare/
├── public/                  # Static assets, logos, favicon, og-image, llms.txt
├── src/
│   ├── app/                 # Next.js App Router (pages, api routes, sitemap, robots)
│   │   ├── about/           # About Us page
│   │   ├── areas-we-serve/  # Areas directory
│   │   ├── blog/            # Blog index & dynamic articles
│   │   ├── contact/         # Contact page
│   │   ├── services/        # Services directory & dynamic service detail pages
│   │   └── api/             # IndexNow route, tells search engines about updates
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Site settings, services, areas, articles and search
│   └── sections/            # Page-specific sections (WhyHomzCare)
├── .env.example             # Environment variable template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies and build scripts
├── tsconfig.json            # TypeScript configuration
└── README.md                # Project documentation
```

---

## Production Build

```bash
# Build production bundle
npm run build

# Start production server
npm start
```

---

## License

Private & Proprietary © Homzcare Smart Home Technical Services. All rights reserved.
