"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { type BlogPost } from "@/lib/blog-posts";
import { LinkedText } from "@/components/LinkedText";
import { ArticleSearchJump } from "@/components/blog/ArticleSearchJump";
import {
  HiOutlineArrowLeft,
  HiOutlineCheck,
  HiOutlineChevronDown,
  HiOutlineLink,
  HiOutlinePhone,
  HiOutlineShare,
} from "react-icons/hi2";

export interface BlogArticleLayoutProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
  url: string;
}

export function BlogArticleLayout({
  post,
  relatedPosts,
  url,
}: BlogArticleLayoutProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const shareMenuRef = useRef<HTMLDivElement | null>(null);
  const canonicalUrl = url || `${siteConfig.url}/blog/${post.slug}`;

  useEffect(() => {
    if (!shareOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        shareMenuRef.current &&
        !shareMenuRef.current.contains(event.target as Node)
      ) {
        setShareOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShareOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [shareOpen]);

  const handleCopyLink = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator?.clipboard) {
        await navigator.clipboard.writeText(canonicalUrl);
      } else if (typeof document !== "undefined") {
        const textarea = document.createElement("textarea");
        textarea.value = canonicalUrl;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
    } finally {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const shareXUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    post.title
  )}&url=${encodeURIComponent(canonicalUrl)}`;
  const shareLinkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    canonicalUrl
  )}`;
  const shareWhatsAppUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `${post.title} - ${canonicalUrl}`
  )}`;

  return (
    <article id="blog-article" className="min-h-screen bg-white text-[#10254D]">
      <ArticleSearchJump post={post} />
      {/* =====================================================================
          1. ARTICLE HEADER (Flat Navy Scrim + Sharp Share & Call Actions)
          ===================================================================== */}
      <section className="relative overflow-hidden bg-[#09172E] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.alt}
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[#09172E]/82"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 container-x max-w-[1160px] mx-auto py-12 sm:py-16 lg:py-20">
          {/* Top Utility Row: Back Link + Share Menu + Direct Call */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10">
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xs"
            >
              <HiOutlineArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All guides</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Share Dropdown Control with Smooth Copy Feedback */}
              <div ref={shareMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setShareOpen((v) => !v)}
                  aria-expanded={shareOpen}
                  aria-haspopup="menu"
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border px-4 py-2.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    copied
                      ? "border-[#4ADE80]/60 bg-[#18612A] text-white"
                      : "border-white/35 bg-[#10254D]/90 text-white hover:border-white/70 hover:bg-[#10254D]"
                  }`}
                >
                  <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                    <HiOutlineShare
                      className={`absolute inset-0 h-4 w-4 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                        copied ? "opacity-0 scale-75" : "opacity-100 scale-100"
                      }`}
                    />
                    <HiOutlineCheck
                      className={`absolute inset-0 h-4 w-4 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                        copied ? "opacity-100 scale-100" : "opacity-0 scale-75"
                      }`}
                    />
                  </span>
                  <span className="transition-opacity duration-200 ease-out">
                    {copied ? "Copied" : "Share"}
                  </span>
                </button>

                <div
                  role="menu"
                  aria-label="Share this guide"
                  aria-hidden={!shareOpen}
                  className={`absolute right-0 top-full mt-2 w-52 origin-top-right rounded-[8px] border border-slate-200 bg-white py-1.5 text-[#10254D] shadow-lg z-40 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                    shareOpen
                      ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                      : "opacity-0 -translate-y-1.5 scale-95 pointer-events-none"
                  }`}
                >
                  <a
                    role="menuitem"
                    tabIndex={shareOpen ? 0 : -1}
                    href={shareWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setShareOpen(false)}
                    className="block px-4 py-2.5 text-sm font-medium hover:bg-[#F4F7FC] transition-colors"
                  >
                    WhatsApp
                  </a>
                  <a
                    role="menuitem"
                    tabIndex={shareOpen ? 0 : -1}
                    href={shareLinkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setShareOpen(false)}
                    className="block px-4 py-2.5 text-sm font-medium hover:bg-[#F4F7FC] transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    role="menuitem"
                    tabIndex={shareOpen ? 0 : -1}
                    href={shareXUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setShareOpen(false)}
                    className="block px-4 py-2.5 text-sm font-medium hover:bg-[#F4F7FC] transition-colors"
                  >
                    X
                  </a>
                  <button
                    role="menuitem"
                    tabIndex={shareOpen ? 0 : -1}
                    type="button"
                    onClick={handleCopyLink}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                      copied
                        ? "bg-[#EBF7EE] text-[#18612A]"
                        : "text-[#10254D] hover:bg-[#F4F7FC]"
                    }`}
                  >
                    <span>{copied ? "Link copied" : "Copy link"}</span>
                    <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                      <HiOutlineLink
                        className={`absolute inset-0 h-4 w-4 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                          copied ? "opacity-0 scale-75" : "opacity-100 scale-100"
                        }`}
                      />
                      <HiOutlineCheck
                        className={`absolute inset-0 h-4 w-4 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                          copied ? "opacity-100 scale-100" : "opacity-0 scale-75"
                        }`}
                      />
                    </span>
                  </button>
                </div>
              </div>

              {/* Direct Call Button */}
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[#1F7A35] hover:bg-[#18612A] px-4 py-2.5 text-sm font-semibold text-white transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09172E]"
              >
                <HiOutlinePhone className="h-4 w-4" aria-hidden="true" />
                <span>Call {siteConfig.phone.primaryDisplay}</span>
              </a>
            </div>
          </div>

          {/* Editorial Title & Quiet Metadata */}
          <div className="max-w-4xl">
            <h1 className="font-newsreader text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.025em] text-white text-balance">
              {post.title}
            </h1>

            {post.subtitle && (
              <p className="mt-4 text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-3xl">
                {post.subtitle}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300 tabular-nums">
              <span>{post.category}</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WIDE SINGLE-COLUMN EDITORIAL ARTICLE (Zero Sidebar, Zero Shadows)
          ===================================================================== */}
      <div className="container-x max-w-[1160px] mx-auto py-12 sm:py-16">
        <div className="max-w-[920px] mx-auto">
          {/* Opening Lead Paragraph with Editorial Drop Cap */}
          <p className="editorial-dropcap text-lg sm:text-[21px] font-normal text-[#1E293B] leading-[1.68] mb-10 text-pretty">
            {post.excerpt}
          </p>

          {/* Key Takeaways Block */}
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <section
              aria-label="Key takeaways"
              className="my-10 bg-[#F4F7FC] p-6 sm:p-8"
            >
              <h2 className="font-newsreader text-2xl sm:text-[26px] font-semibold text-[#10254D] tracking-[-0.015em] mb-5">
                Key takeaways
              </h2>
              <ul className="list-disc pl-5 space-y-3 m-0 marker:text-[#1557A0]">
                {post.keyTakeaways.map((point, idx) => (
                  <li
                    key={idx}
                    className="text-[15px] sm:text-base text-[#1E293B] leading-[1.6] pl-1"
                  >
                    <LinkedText text={point} links={post.textLinks} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Technical Benchmarks Specification Table */}
          {post.specifications && post.specifications.length > 0 && (
            <section aria-label="Technical specifications" className="my-12">
              <h2 className="font-oswald text-2xl sm:text-[28px] font-semibold text-navy tracking-[0.01em] mb-4">
                Dubai service standards at a glance
              </h2>

              <div className="overflow-x-auto border border-slate-200 bg-white">
                <table className="w-full text-left border-collapse m-0 tabular-nums">
                  <thead>
                    <tr className="bg-[#F4F7FC] border-b border-slate-200">
                      <th
                        scope="col"
                        className="w-1/2 px-5 py-4 text-left font-oswald text-lg sm:text-[19px] font-semibold text-navy tracking-[0.01em] border-r border-slate-200"
                      >
                        Standard
                      </th>
                      <th
                        scope="col"
                        className="w-1/2 px-5 py-4 text-left font-oswald text-lg sm:text-[19px] font-semibold text-navy tracking-[0.01em]"
                      >
                        Specification
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-source-serif-4 text-sm sm:text-[15.5px]">
                    {post.specifications.map((spec, i) => (
                      <tr key={i} className={i % 2 === 1 ? "bg-[#F8FAFC]" : "bg-white"}>
                        <th
                          scope="row"
                          className="w-1/2 px-5 py-3.5 text-left font-normal text-[#475569] border-r border-slate-200 align-top"
                        >
                          {spec.label}
                        </th>
                        <td className="w-1/2 px-5 py-3.5 text-left font-semibold text-[#10254D] align-top">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Main Article Body */}
          <div className="prose max-w-none text-[#334155] prose-headings:font-newsreader prose-headings:font-semibold prose-headings:text-[#10254D]">
            {post.content.map((sec, i) => (
              <section key={i} className="mb-10">
                <h2>{sec.h2}</h2>

                {sec.paragraphs.map((p, j) => (
                  <p key={j}><LinkedText text={p} links={post.textLinks} /></p>
                ))}

                {sec.listItems && sec.listItems.length > 0 && (
                  <ul className="my-4 space-y-2">
                    {sec.listItems.map((item, k) => (
                      <li key={k}><LinkedText text={item} links={post.textLinks} /></li>
                    ))}
                  </ul>
                )}

                {sec.internalLink && (
                  <div className="not-prose my-7 rounded-[10px] bg-[#E8F2FC] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[15px] font-medium text-[#10254D] !m-0 leading-snug">
                      {sec.internalLink.text}
                    </p>
                    <Link
                      href={sec.internalLink.href}
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[8px] border border-[#10254D]/15 bg-white hover:bg-[#F4F7FC] px-5 py-2.5 text-sm font-semibold !text-[#10254D] !no-underline transition-colors whitespace-nowrap"
                    >
                      {sec.internalLink.label}
                    </Link>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Inline Editorial Image */}
          {post.inlineImage && (
            <figure className="my-10 overflow-hidden bg-slate-100">
              <div className="relative aspect-video w-full">
                <Image
                  src={post.inlineImage.url}
                  alt={post.inlineImage.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 920px"
                  className="object-cover object-center"
                  loading="lazy"
                />
              </div>
              <figcaption className="pt-3 text-xs sm:text-sm text-[#475569] bg-white">
                {post.inlineImage.caption}
              </figcaption>
            </figure>
          )}

          {/* Pull Quote (Clean Tinted Block, Zero Left Stripe) */}
          {post.pullQuote && (
            <figure className="my-10 bg-[#F4F7FC] p-6 sm:p-8">
              <blockquote>
                <p className="font-newsreader text-xl sm:text-2xl font-medium text-[#10254D] leading-[1.45] m-0">
                  “{post.pullQuote.quote}”
                </p>
              </blockquote>
              <figcaption className="mt-4 text-sm text-[#475569]">
                <span className="font-semibold text-[#10254D]">
                  {post.pullQuote.author}
                </span>
              </figcaption>
            </figure>
          )}

          {/* Maintenance Note (Clean Surface, Zero Left Stripe) */}
          {post.proTip && (
            <aside
              aria-label="Maintenance tip"
              className="my-10 bg-[#E8F2FC] p-6 sm:p-7"
            >
              <h3 className="font-newsreader text-xl font-semibold text-[#10254D] m-0 mb-2">
                {post.proTip.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#1E293B] leading-[1.68] m-0">
                {post.proTip.text}
              </p>
            </aside>
          )}

          {/* FAQ Accordion (Hairline Style Matching /contact & Service Pages) */}
          {post.faqs && post.faqs.length > 0 && (
            <section aria-label="Frequently asked questions" className="my-12">
              <h2 className="font-newsreader text-2xl sm:text-3xl font-semibold text-[#10254D] tracking-[-0.02em] mb-6">
                Frequently asked questions
              </h2>
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {post.faqs.map((faq, idx) => (
                  <details key={idx} className="group">
                    <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-6 py-5 text-left font-heading text-base sm:text-[17px] font-semibold text-[#10254D] hover:text-[#1F7A35] transition-colors list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D]">
                      <span className="leading-snug">{faq.q}</span>
                      <HiOutlineChevronDown
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-[#10254D] group-open:rotate-180 transition-transform duration-200"
                      />
                    </summary>
                    <p className="pb-5 pr-8 text-sm sm:text-[15px] text-[#334155] leading-relaxed m-0">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Quiet Official Reference Links */}
          {post.aboutArticle?.sourceLinks &&
            post.aboutArticle.sourceLinks.length > 0 && (
              <p className="mt-8 text-xs text-[#475569] leading-relaxed">
                References:{" "}
                {post.aboutArticle.sourceLinks.map((source, idx) => (
                  <span key={source.url}>
                    {idx > 0 && ", "}
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1557A0] hover:text-[#10254D] underline underline-offset-2 transition-colors"
                    >
                      {source.label}
                    </a>
                  </span>
                ))}
                .
              </p>
            )}

          {/* Clean End-of-Article Contact Band */}
          <div className="my-12 bg-[#C2DCF5] text-[#10254D] p-8 sm:p-10 text-center">
            <h2 className="font-newsreader text-2xl sm:text-3xl font-semibold text-[#10254D] leading-snug max-w-xl mx-auto">
              Need help with your Dubai villa?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#1E293B] max-w-xl mx-auto leading-relaxed">
              Speak directly with our licensed team for same-day dispatch and written estimates before work starts.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#1F7A35] hover:bg-[#18612A] px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                Request a free quote
              </Link>
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="w-full sm:w-auto inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#10254D] hover:bg-[#1B3A6B] px-6 py-3 text-sm font-semibold text-white transition-colors tabular-nums"
              >
                Call {siteConfig.phone.primaryDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* =====================================================================
            3. RELATED GUIDES (No Zoom on Hover, No Floating Category Pill)
            ===================================================================== */}
        {relatedPosts && relatedPosts.length > 0 && (
          <section aria-label="Related guides" className="mt-14 sm:mt-16">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
              <h2 className="font-newsreader text-2xl sm:text-3xl font-semibold text-[#10254D] tracking-[-0.02em]">
                Related technical guides
              </h2>
              <Link
                href="/blog"
                className="text-sm font-semibold text-[#1557A0] hover:text-[#10254D] underline underline-offset-4 transition-colors"
              >
                View all articles
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedPosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10254D] rounded-xs"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={item.featuredImage.url}
                      alt={item.featuredImage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover object-center"
                      loading="lazy"
                    />
                  </div>
                  <div className="pt-4 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#475569] mb-2 tabular-nums">
                      <span>{item.category}</span>
                      <span>{item.readTime}</span>
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-[#10254D] group-hover:text-[#1F7A35] transition-colors leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#334155] line-clamp-2 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
