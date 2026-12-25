import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { blogPosts, blogBySlug } from "@/lib/blog-posts";
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema, localBusinessSchema } from "@/components/json-ld";
import { BlogArticleLayout } from "@/components/BlogArticleLayout";

type Params = { slug: string };

// Unknown addresses return a real 404 instead of a page that says "not found" with status 200
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  const url = `${siteConfig.url}/blog/${post.slug}`;
  const ogImage = post.featuredImage?.url || `${siteConfig.url}/og-image.jpg`;

  return {
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url,
      siteName: siteConfig.name,
      publishedTime: post.publishDate,
      modifiedTime: post.modifiedDate || post.publishDate,
      authors: [post.author.name],
      images: [
        {
          url: ogImage,
          alt: post.featuredImage?.alt || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) notFound();

  const url = `${siteConfig.url}/blog/${post.slug}`;

  // Find 2-3 related posts
  const relatedPosts = (post.relatedSlugs
    ? post.relatedSlugs.map((s) => blogBySlug(s)).filter(Boolean)
    : blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3)) as typeof blogPosts;

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          articleSchema({
            title: post.title,
            description: post.excerpt,
            url,
            image: post.featuredImage.url,
            publishDate: post.publishDate,
            modifiedDate: post.modifiedDate,
            category: post.category,
          }),
          post.faqs && post.faqs.length > 0 ? faqSchema(post.faqs) : null,
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Blog", url: `${siteConfig.url}/blog` },
            { name: post.title, url },
          ]),
        ].filter(Boolean) as object[]}
      />

      <BlogArticleLayout
        post={post}
        relatedPosts={relatedPosts}
        url={url}
      />
    </>
  );
}
