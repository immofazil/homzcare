import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { blogPosts, blogBySlug } from "@/lib/data";
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema, localBusinessSchema } from "@/components/json-ld";
import { BlogArticleLayout } from "@/components/BlogArticleLayout";

type Params = { slug: string };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) return { title: "Article Not Found | Homzcare Blog" };

  const url = `${siteConfig.url}/blog/${post.slug}`;
  const ogImage = post.featuredImage?.url || `${siteConfig.url}/og-image.jpg`;

  return {
    title: `${post.title} | Homzcare Blog`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: `${post.title} | Homzcare Blog`,
      description: post.excerpt,
      url,
      siteName: siteConfig.name,
      publishedTime: post.publishDate,
      modifiedTime: post.modifiedDate || post.publishDate,
      authors: [post.author.name],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.featuredImage?.alt || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Homzcare Blog`,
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
          articleSchema(
            post.title,
            post.excerpt,
            url,
            post.publishDate,
            post.author,
            post.featuredImage.url,
            post.modifiedDate,
            post.category,
            post.aboutArticle?.reviewedBy
          ),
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
