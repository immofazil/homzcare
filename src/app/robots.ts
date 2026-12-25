import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

// One open rule covers Google, Bing and the AI search crawlers (ChatGPT, Claude,
// Perplexity, Gemini). /search and /thank-you are not blocked here because they
// carry a noindex tag, and a crawler has to open a page to see that tag.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
