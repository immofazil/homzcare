# Image Placeholders

The site uses a single AI-generated hero image at `public/og-image.jpg` (1200x630).
Additional photographs on the About page are loaded from Unsplash via direct CDN links.

## How to replace with your own images

1. Drop your brand photos into this folder, e.g. `team.jpg`, `office.jpg`, `hero-villa.jpg`.
2. Update the `background-image` URL inside:
   - `src/app/page.tsx` (hero section)
   - `src/app/about/page.tsx` (about page team photo)
3. For each image, add descriptive `alt` text and consider adding to the `next/image`
   component for responsive sizing.

## Recommended image sizes

- Hero: 1920x1080 (JPG or WebP, compressed under 250KB)
- About team: 1200x800
- Service icons: SVG preferred (already implemented via react-icons)

## File map

- `public/og-image.jpg` - Open Graph / social share image (1200x630)
- `public/favicon.svg` - Browser tab icon
- `public/logo.svg` - Brand logo

You can drop additional assets here and reference them as `/placeholders/your-file.jpg`.
