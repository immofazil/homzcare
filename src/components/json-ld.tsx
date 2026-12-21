import { siteConfig } from "@/lib/site-config";

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.svg`,
  email: siteConfig.email,
  telephone: siteConfig.phone.primary,
});

export const localBusinessSchema = (options?: { includeAggregateRating?: boolean }) => ({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${siteConfig.url}#business`,
  name: siteConfig.name,
  alternateName: ["Homzcare", "HomeCare Dubai"],
  description: siteConfig.description,
  image: `${siteConfig.url}/og-image.jpg`,
  url: siteConfig.url,
  telephone: siteConfig.phone.primary,
  email: siteConfig.email,
  priceRange: "AED 150 - AED 25000",
  knowsAbout: [
    "AC Maintenance",
    "AC Repair and Duct Cleaning",
    "Residential and Deep Cleaning",
    "Smart Home Automation",
    "CCTV Surveillance",
    "Electrical and Plumbing",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.line1,
    addressLocality: siteConfig.address.city,
    addressCountry: "AE",
    postalCode: "00000",
    addressRegion: siteConfig.address.line2,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.1869,
    longitude: 55.2611,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday"],
      opens: "08:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Sunday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  areaServed: siteConfig.serviceAreas.map((area) => ({
    "@type": "Place",
    name: area,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
  })),
  ...(options?.includeAggregateRating
    ? {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          bestRating: "5",
          worstRating: "1",
          ratingCount: "120",
          reviewCount: "120",
        },
      }
    : {}),
});

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    item: item.url,
  })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
});

export const serviceSchema = (name: string, description: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: name,
  provider: {
    "@type": "LocalBusiness",
    name: siteConfig.name,
    telephone: siteConfig.phone.primary,
  },
  areaServed: { "@type": "City", name: "Dubai", addressCountry: "AE" },
  description,
  url,
});

export const articleSchema = (
  title: string,
  description: string,
  url: string,
  publishDate: string,
  author: string | { name: string; role?: string; bio?: string },
  image?: string,
  dateModified?: string,
  category?: string,
  reviewedBy?: string,
) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: title,
  description,
  url,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": url,
  },
  image: image ? (image.startsWith("http") ? image : `${siteConfig.url}${image}`) : `${siteConfig.url}/og-image.jpg`,
  datePublished: publishDate,
  dateModified: dateModified || publishDate,
  articleSection: category || "Home Maintenance & Security",
  inLanguage: "en-AE",
  isAccessibleForFree: true,
  author: typeof author === "string" 
    ? { "@type": "Organization", name: author }
    : {
        "@type": "Person",
        name: author.name,
        jobTitle: author.role || "Technical Specialist",
        description: author.bio,
      },
  reviewedBy: reviewedBy
    ? {
        "@type": "Person",
        name: reviewedBy.replace(/,\s*.*$/, ""),
      }
    : undefined,
  publisher: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.svg` },
  },
});

export function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
