# Homzcare - Smart Home Technical Services

A modern, high-performance, and SEO-optimized web application for **Homzcare Smart Home Technical Services**, Dubai, UAE.

- **Website:** [https://www.homzcare.ae](https://www.homzcare.ae)
- **Tech Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Drizzle ORM · PostgreSQL
- **What it includes:**
  - Pages for 7 services, 16 villa areas, 9 guides, about, contact and legal
  - One search behind both the header dropdown and `/search`, covering full article text
  - Google and AI search basics: sitemap, robots, structured business data, `llms.txt`
  - Cookie consent, with Google Analytics loading only after a visitor accepts
  - Lead API with rate limiting (`/api/leads`). No page shows an enquiry form at the moment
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
│   │   ├── areas-we-serve/  # Areas directory
│   │   ├── blog/            # Blog index & dynamic articles
│   │   ├── contact/         # Contact & instant quote page
│   │   ├── services/        # Services directory & dynamic service detail pages
│   │   ├── thank-you/       # Submission confirmation page
│   │   └── api/             # API routes (/api/contact, /api/leads, etc.)
│   ├── components/          # Reusable UI components
│   ├── db/                  # Drizzle ORM database schema & client configuration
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
