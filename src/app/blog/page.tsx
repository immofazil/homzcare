import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { blogPosts } from "@/lib/data";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { HiOutlineArrowRight } from "react-icons/hi";

export const metadata: Metadata = {
  title: "Homzcare Blog | Smart Home & Maintenance Guides for Dubai",
  description:
    "Practical guides for Dubai homeowners: CCTV, smart home, AC, plumbing, electrical, and handyman tips from the Homzcare team.",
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
            { name: "Blog", url: `${siteConfig.url}/blog` },
          ]),
        ]}
      />

      <section className="bg-soft border-b border-line overflow-hidden">
        <div className="container-x py-14 md:py-20">
          <div className="max-w-3xl">
            <h1 className="reveal h-eyebrow">Homzcare Blog</h1>
            <h2 className="reveal delay-100 h-title">Practical guides for Dubai homeowners</h2>
            <p className="reveal delay-200 h-sub mt-4">
              How to choose a CCTV system, what an annual maintenance contract covers, why your
              Wi-Fi drops, and more. Written by the Homzcare team.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white overflow-hidden">
        <div className="container-x">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.map((p, idx) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className={`reveal delay-${((idx % 3) + 1) * 100} card flex flex-col h-full`}
              >
                <div className="text-[12px] font-semibold uppercase tracking-wide text-green mb-2">
                  {p.category}
                </div>
                <h2 className="text-[18px] font-bold text-navy leading-snug mb-2">{p.title}</h2>
                <p className="text-sm text-ink-soft leading-relaxed flex-1">{p.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-[12px] text-ink-mute">
                  <span>{p.readTime} &middot; {new Date(p.publishDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</span>
                  <span className="inline-flex items-center gap-1 text-green font-semibold">Read <HiOutlineArrowRight /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
