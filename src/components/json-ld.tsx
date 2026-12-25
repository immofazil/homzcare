import { siteConfig } from "@/lib/site-config";

const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
const BUSINESS_ID = `${siteConfig.url}/#business`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

const KNOWS_ABOUT = [
  "AC Maintenance",
  "AC Repair and Duct Cleaning",
  "Villa Deep Cleaning",
  "Water Tank Sanitization",
  "Smart Home Automation",
  "Smart Lighting",
  "CCTV Surveillance",
  "Access Control",
  "Audio and Video Solutions",
  "Electrical and Plumbing",
];

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
  addressLocality: siteConfig.address.city,
  addressRegion: "Dubai",
  addressCountry: "AE",
};

const SAME_AS = siteConfig.sameAs.length > 0 ? { sameAs: siteConfig.sameAs } : {};

/** Tells Google which site name to show in search results. */
export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: siteConfig.name,
  alternateName: [siteConfig.legalName, "homzcare.ae"],
  url: `${siteConfig.url}/`,
  inLanguage: "en-AE",
  publisher: { "@id": ORGANIZATION_ID },
});

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon-512.png`,
  email: siteConfig.email,
  telephone: siteConfig.phone.primary,
  knowsAbout: KNOWS_ABOUT,
  address: ADDRESS,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: siteConfig.phone.primary,
    email: siteConfig.email,
    areaServed: "AE",
    availableLanguage: "English",
  },
  ...SAME_AS,
});

export const localBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": BUSINESS_ID,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  description: siteConfig.description,
  image: `${siteConfig.url}/og-image.jpg`,
  logo: `${siteConfig.url}/icon-512.png`,
  url: siteConfig.url,
  telephone: siteConfig.phone.primary,
  email: siteConfig.email,
  priceRange: "AED 150 - AED 25000",
  knowsAbout: KNOWS_ABOUT,
  address: ADDRESS,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.1869,
    longitude: 55.2611,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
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
  parentOrganization: { "@id": ORGANIZATION_ID },
  ...SAME_AS,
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

export const serviceSchema = (
  name: string,
  description: string,
  url: string,
  image?: string
) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${url}#service`,
  name,
  serviceType: name,
  description,
  url,
  ...(image ? { image } : {}),
  provider: {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    telephone: siteConfig.phone.primary,
    address: ADDRESS,
  },
  areaServed: siteConfig.serviceAreas.map((area) => ({
    "@type": "Place",
    name: `${area}, Dubai`,
  })),
});

export const articleSchema = ({
  title,
  description,
  url,
  image,
  publishDate,
  modifiedDate,
  category,
}: {
  title: string;
  description: string;
  url: string;
  image: string;
  publishDate: string;
  modifiedDate?: string;
  category: string;
}) => {
  // Articles are written by the company, so both roles point to it
  const company = {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: `${siteConfig.url}/icon-512.png` },
  };
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: `${siteConfig.url}${image}`,
    datePublished: publishDate,
    dateModified: modifiedDate || publishDate,
    articleSection: category,
    inLanguage: "en-AE",
    isAccessibleForFree: true,
    author: company,
    publisher: company,
  };
};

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
