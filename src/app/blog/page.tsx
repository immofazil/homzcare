import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { blogPosts } from "@/lib/blog-posts";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogClient } from "./blog-client";

export const metadata: Metadata = {
  title: "Dubai Villa Maintenance & Smart Home Guides",
  description:
    "Practical Dubai villa guides on AC maintenance, water tank cleaning, DEWA electrical safety, smart home automation, painting, and CCTV.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Dubai Villa Maintenance & Smart Home Guides",
    description:
      "Practical Dubai villa guides on AC maintenance, water tank cleaning, DEWA electrical safety, smart home automation, painting, and CCTV.",
    url: `${siteConfig.url}/blog`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/generated/hero-blog.jpg`,
        width: 1344,
        height: 756,
        alt: "Homzcare Dubai Villa Care Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dubai Villa Maintenance & Smart Home Guides",
    description:
      "Practical Dubai villa guides on AC maintenance, water tank cleaning, DEWA electrical safety, smart home automation, painting, and CCTV.",
    images: [`${siteConfig.url}/generated/hero-blog.jpg`],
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
