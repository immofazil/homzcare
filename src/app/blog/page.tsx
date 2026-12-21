import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { blogPosts } from "@/lib/data";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogClient } from "./blog-client";

export const metadata: Metadata = {
  title: "Blog - Smart Home, AC Maintenance and Cleaning Guides",
  description:
    "Explore Homzcare's blog: practical guides for AC maintenance and duct cleaning, residential deep cleaning, smart home automation, and SIRA CCTV security across Palm Jumeirah, Dubai Springs, and Dubai.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog - Smart Home, AC Maintenance and Cleaning Guides",
    description:
      "Practical guides for AC maintenance, residential deep cleaning, smart home automation, and SIRA CCTV security across Palm Jumeirah, Dubai Springs, and Dubai.",
    url: `${siteConfig.url}/blog`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Homzcare Blog - Dubai Home Maintenance & Engineering Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog - Smart Home, AC Maintenance and Cleaning Guides",
    description:
      "Practical guides for AC maintenance, residential cleaning, smart home, and CCTV in Dubai.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

export default function BlogPage() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Blog", url: `${siteConfig.url}/blog` },
          ]),
        ]}
      />

      {/* 1. Full-Width Top Hero Section */}
      <BlogHero
        title="Blog"
        subtitle="Practical blueprints for AC maintenance, residential deep cleaning, smart home automation, and villa care across Palm Jumeirah, Dubai Springs, and Dubai."
        bgImageUrl="/blog-hero.jpg"
        bgImageAlt="Luxury modern Dubai villa at twilight with warm smart lighting and reflection pool"
        fontStyle="serif"
      />

      {/* 2. Main Content Surface: Filters, 3-Column Card Grid, Pagination & Newsletter */}
      <div className="container-x py-12 sm:py-16 md:py-20">
        <BlogClient posts={blogPosts} />
      </div>
    </>
  );
}
