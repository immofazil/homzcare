import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { blogPosts } from "@/lib/data";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogClient } from "./blog-client";

export const metadata: Metadata = {
  title: "Blog - Smart Home, AC Maintenance and Villa Care Guides",
  description:
    "Explore Homzcare's editorial guides on AC maintenance, water tank disinfection, DEWA electrical safety, smart home automation, villa painting, and SIRA CCTV security in Dubai.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog - Smart Home, AC Maintenance and Villa Care Guides",
    description:
      "Practical guides for AC maintenance, water tank cleaning, electrical safety, smart home automation, and SIRA CCTV security across Dubai.",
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
    title: "Blog - Smart Home, AC Maintenance and Villa Care Guides",
    description:
      "Practical guides for AC maintenance, water tank cleaning, electrical safety, smart home, and CCTV in Dubai.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

export default function BlogPage() {
  return (
    <div className="bg-white min-h-screen">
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

      {/* 1. Luminous Pastel Grid Editorial Hero */}
      <BlogHero
        title="Insights for modern Dubai villa care"
        subtitle="Explore guides, technical checklists, and updates designed to help Dubai homeowners manage comfort, security, and maintenance with clarity and confidence."
      />

      {/* 2. Pure White Editorial Article Showcase */}
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-8 pb-20 sm:pt-12 sm:pb-28">
        <BlogClient posts={blogPosts} />
      </div>
    </div>
  );
}
