# Homzcare - Smart Home Technical Services

A modern, high-performance, and SEO-optimized web application for **Homzcare Smart Home Technical Services**, Dubai, UAE.

- **Website:** [https://www.homzcare.ae](https://www.homzcare.ae)
- **Tech Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Drizzle ORM · PostgreSQL
- **Key Features:**
  - Interactive Smart Trust Constellation HUD
  - Real-time Global Search Overlay (Services, Areas, Guides) with keyboard shortcuts (`Cmd+K` / `/` / `Esc`)
  - Dynamic 7 Core Services Strip Carousel with fluid drag and navigation
  - Comprehensive Areas We Serve directory (9+ Dubai communities)
  - Interactive Services Accordion with visual preview showcase
  - Lead capture form with anti-spam protection, rate limiting, and webhook integration
  - Rich JSON-LD Structured Data (Organization, LocalBusiness, Service, FAQPage, BreadcrumbList, Article)
  - AI Crawler optimization manifest (`llms.txt`)
  - Full mobile responsiveness with tactile micro-interactions and high-contrast accessibility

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

Configure your `.env` file based on `.env.example`:

```env
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/homzcare
IP_HASH_SALT=your-secure-salt-key

# Optional: Webhook URL for CRM / Google Sheets forwarding
LEAD_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
```

---

## Database Management

Apply database migrations via Drizzle ORM:

```bash
# Push schema updates to PostgreSQL
npx drizzle-kit push
```

---

## Project Structure

```
homzcare/
├── public/                  # Static assets, logos, favicon, og-image, llms.txt
├── src/
│   ├── app/                 # Next.js App Router (pages, api routes, sitemap, robots)
│   │   ├── about/           # About Us page
│   │   ├── areas-we-serve/  # Areas directory & dynamic community hubs
│   │   ├── blog/            # Blog index & dynamic articles
│   │   ├── contact/         # Contact & instant quote page
│   │   ├── services/        # Services directory & dynamic service detail pages
│   │   ├── thank-you/       # Submission confirmation page
│   │   └── api/             # API routes (/api/contact, /api/leads, etc.)
│   ├── components/          # Reusable UI components & HUD widgets
│   ├── db/                  # Drizzle ORM database schema & client configuration
│   ├── hooks/               # Custom React hooks (e.g. useGlobalFormRateLimit)
│   ├── lib/                 # Site configuration, constants, and structured data
│   └── sections/            # Page-specific sections (WhyHomzCare, AreasWeServe, etc.)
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
