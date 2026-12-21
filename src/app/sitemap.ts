import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { services, blogPosts } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "",
    "/about",
    "/services",
    "/areas-we-serve",
    "/contact",
    "/blog",
    "/privacy-policy",
    "/terms-conditions",
  ];
  const staticEntries = staticPaths.map((p) => ({
    url: `${siteConfig.url}${p}`,
    lastModified: now,
    changeFrequency: p === "" ? ("weekly" as const) : ("monthly" as const),
    priority: p === "" ? 1.0 : 0.8,
  }));
  const serviceEntries = services.map((s) => ({
    url: `${siteConfig.url}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  const blogEntries = blogPosts.map((p) => ({
    url: `${siteConfig.url}/blog/${p.slug}`,
    lastModified: new Date(p.modifiedDate || p.publishDate),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...staticEntries, ...serviceEntries, ...blogEntries];
}
