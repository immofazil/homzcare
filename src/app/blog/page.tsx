import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { blogPosts } from "@/lib/data";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { BlogClient } from "./blog-client";

export const metadata: Metadata = {
  title: "Homzcare Journal | Smart Home & Engineering Guides for Dubai",
  description:
    "Engineering insights and technical guides for Dubai homeowners: CCTV security standards, smart home automation ROI, Wi-Fi mesh optimization, and HVAC preventative maintenance.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Journal", url: `${siteConfig.url}/blog` },
          ]),
        ]}
      />

      {/* Editorial Journal Header */}
      <section className="bg-soft border-b border-line/60 py-14 md:py-20 overflow-hidden">
        <div className="container-x max-w-4xl">
          <div className="reveal">
            <h1 className="h-eyebrow font-heading mb-2">HOMZCARE TECHNICAL JOURNAL</h1>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy font-heading">
              Engineering Insights & Property Architecture
            </h2>
            <p className="mt-4 text-base sm:text-lg text-ink-soft leading-relaxed font-sans max-w-2xl">
              Practical guides and technical investigations by certified Dubai engineers covering
              SIRA-compliant CCTV, smart home automation, Tri-Band Wi-Fi backhauls, and preventative
              climate management.
            </p>
          </div>
        </div>
      </section>

      {/* Main Editorial Publication */}
      <section className="section bg-white overflow-hidden">
        <div className="container-x">
          <BlogClient posts={blogPosts} />
        </div>
      </section>
    </>
  );
}
