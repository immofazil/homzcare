import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { blogPosts, blogBySlug, serviceBySlug } from "@/lib/data";
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema, localBusinessSchema } from "@/components/json-ld";
import { CTASection } from "@/components/sections";
import { HiOutlineArrowRight } from "react-icons/hi";

type Params = { slug: string };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> },
): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: `${post.title} | Homzcare Blog`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) notFound();

  const url = `${siteConfig.url}/blog/${post.slug}`;
  const related = post.relatedService ? serviceBySlug(post.relatedService) : null;

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          articleSchema(post.title, post.excerpt, url, post.publishDate, post.author),
          post.faqs ? faqSchema(post.faqs) : null,
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Blog", url: `${siteConfig.url}/blog` },
            { name: post.title, url },
          ]),
        ].filter(Boolean) as object[]}
      />

      <article className="bg-soft border-b border-line">
        <div className="container-x py-12 md:py-16 max-w-3xl">
          <Link href="/blog" className="text-sm text-navy font-semibold hover:text-green inline-flex items-center gap-1">
            <span className="rotate-180 inline-flex"><HiOutlineArrowRight /></span> Back to blog
          </Link>
          <h1 className="h-eyebrow mt-4">{post.category}</h1>
          <h2 className="h-title mt-2">{post.title}</h2>
          <p className="h-sub mt-3">{post.excerpt}</p>
          <div className="mt-4 text-sm text-ink-mute">
            By {post.author} &middot; {new Date(post.publishDate).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })} &middot; {post.readTime}
          </div>
        </div>
      </article>

      <section className="section bg-white">
        <div className="container-x max-w-3xl">
          <div className="prose">
            {post.content.map((sec, i) => (
              <div key={i}>
                <h2>{sec.h2}</h2>
                {sec.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            ))}
          </div>

          {related && (
            <div className="mt-12 p-5 rounded-lg bg-soft border border-line">
              <p className="text-sm text-ink-soft mb-2">Related service</p>
              <Link href={`/services/${related.slug}`} className="inline-flex items-center gap-1 text-navy font-bold hover:text-green">
                {related.name} <HiOutlineArrowRight />
              </Link>
              <p className="text-sm text-ink-soft mt-1">{related.tagline}</p>
            </div>
          )}

          {post.faqs && post.faqs.length > 0 && (
            <div className="mt-12">
              <h2 className="h-title">Frequently asked questions</h2>
              <div className="mt-5 space-y-3">
                {post.faqs.map((f) => (
                  <details key={f.q} className="group border border-line rounded-lg p-4 open:bg-soft">
                    <summary className="cursor-pointer font-semibold text-navy flex items-center justify-between">
                      <span>{f.q}</span>
                      <span className="text-green text-xl group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="mt-3 text-ink-soft text-[15px] leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
