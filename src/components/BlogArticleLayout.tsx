"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { BlogPost } from "@/lib/data";
import {
  HiOutlineArrowLeft,
  HiOutlineShare,
  HiOutlineCheck,
  HiOutlineClock,
  HiOutlineCalendar,
  HiOutlineSparkles,
  HiOutlineArrowRight,
  HiOutlineArrowUpRight,
  HiOutlinePhone,
  HiOutlineChevronDown,
} from "react-icons/hi2";
import { FaWhatsapp, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";

export interface BlogArticleLayoutProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
  url: string;
}

export function BlogArticleLayout({ post, relatedPosts, url }: BlogArticleLayoutProps) {
  const [copied, setCopied] = useState(false);
  const canonicalUrl = url || `${siteConfig.url}/blog/${post.slug}`;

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
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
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

  const formattedDate = new Date(post.publishDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const formattedModifiedDate = post.modifiedDate
    ? new Date(post.modifiedDate).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : formattedDate;

  return (
    <article className="min-h-screen bg-slate-50/50 text-slate-900 selection:bg-emerald-500 selection:text-white pb-16">
      {/* =========================================================================
          1. CINEMATIC EDITORIAL HERO (Under Global Header)
          ========================================================================= */}
      <section className="relative overflow-hidden bg-navy text-white min-h-[440px] sm:min-h-[480px] lg:min-h-[540px] flex items-end">
        {/* Featured Image Background with Optical Vignette */}
        <div className="absolute inset-0 z-0">
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center transform scale-105 transition-transform duration-1000"
          />
          {/* Layered Editorial Dark Overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-navy/80"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-radial-at-c from-transparent via-slate-950/40 to-slate-950/90"
            aria-hidden="true"
          />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 w-full container-x py-10 sm:py-14 lg:py-16">
          {/* Top Bar: Utility Action Buttons */}
          <div className="flex items-center justify-end gap-2 mb-6">
            <Link
              href="/blog"
              className="inline-flex h-11 px-4 items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md transition-all"
              aria-label="Back to Blog index"
            >
              <HiOutlineArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">All Guides</span>
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={handleCopyLink}
                className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full active:scale-95 border text-sm backdrop-blur-md transition-all duration-200 cursor-pointer shadow-sm ${
                  copied
                    ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
                    : "bg-white/10 hover:bg-white/20 border-white/20 text-white hover:scale-105"
                }`}
                aria-label="Copy guide link to clipboard"
                title="Copy link"
              >
                {copied ? (
                  <HiOutlineCheck className="h-5 w-5 text-emerald-300 transition-transform duration-200 scale-110" />
                ) : (
                  <HiOutlineShare className="h-5 w-5 transition-transform duration-200" />
                )}
              </button>

              {/* Smooth Link Copied Floating Tooltip */}
              <div
                role="status"
                aria-live="polite"
                className={`absolute top-full mt-2.5 right-0 z-40 transition-all duration-300 ease-out origin-top-right ${
                  copied
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                    : "opacity-0 -translate-y-1.5 scale-95 pointer-events-none"
                }`}
              >
                <div className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-950/95 text-white text-xs font-semibold shadow-2xl border border-white/15 backdrop-blur-xl whitespace-nowrap">
                  {/* Subtle top caret pointer */}
                  <div className="absolute -top-1 right-4 w-2 h-2 bg-slate-950 rotate-45 border-t border-l border-white/15" />
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/25 text-emerald-400">
                    <HiOutlineCheck className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span className="text-slate-100">Link copied!</span>
                </div>
              </div>
            </div>
          </div>

          {/* SINGLE H1 TITLE (Editorial Typography with Text Stroke Accent) */}
          <div className="max-w-4xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight text-white drop-shadow-md">
              {post.title}
            </h1>

            {post.subtitle && (
              <p className="mt-4 text-base sm:text-lg lg:text-xl text-slate-200/90 font-medium leading-relaxed max-w-3xl">
                {post.subtitle}
              </p>
            )}

            {/* Hero Meta Line */}
            <div className="mt-6 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2 font-semibold text-white">
                <span className="h-6 w-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">
                  {post.author.name.charAt(0)}
                </span>
                <span>{post.author.name}</span>
              </div>
              <span className="text-slate-500 select-none">|</span>
              <div className="flex items-center gap-1.5">
                <HiOutlineCalendar className="h-4 w-4 text-emerald-400" />
                <span>{formattedDate}</span>
              </div>
              <span className="text-slate-500 select-none">|</span>
              <div className="flex items-center gap-1.5">
                <HiOutlineClock className="h-4 w-4 text-emerald-400" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. MAIN EDITORIAL CONTENT SURFACE (Expanded 1280px container, 75/25 grid)
          ========================================================================= */}
      <div className="container-x max-w-[1280px] mx-auto pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-10 lg:gap-14 items-start">
          {/* Main Article Column */}
          <main className="bg-white rounded-none p-6 sm:p-10 md:p-12 shadow-[0_4px_30px_rgba(0,0,0,0.04)] border border-slate-100/80">
            {/* Mobile Share Bar (Minimal Editorial) */}
            <div className="lg:hidden p-3.5 mb-6 border border-slate-900/10 bg-[#102a50]/[0.04] rounded-none flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Share:</span>
              <div className="flex items-center gap-3 text-slate-600">
                <a
                  href={shareWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on WhatsApp"
                  className="p-1 hover:text-[#25D366] transition-colors"
                >
                  <FaWhatsapp className="h-4 w-4" />
                </a>
                <a
                  href={shareLinkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="p-1 hover:text-[#0A66C2] transition-colors"
                >
                  <FaLinkedinIn className="h-4 w-4" />
                </a>
                <a
                  href={shareXUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  className="p-1 hover:text-black transition-colors"
                >
                  <FaXTwitter className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Copy article link"
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-navy transition-colors pl-2 border-l border-slate-900/10"
                >
                  <HiOutlineShare className="h-4 w-4" />
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            {/* BOLD INTRODUCTORY PARAGRAPH */}
            <p className="editorial-dropcap text-lg sm:text-xl font-medium text-slate-800 leading-relaxed mb-8">
              {post.excerpt}
            </p>

            {/* =========================================================================
                KEY TAKEAWAYS BLOCK (Clean Editorial Style)
                ========================================================================= */}
            <section
              aria-label="Key takeaways"
              className="my-10 rounded-none border border-slate-900/10 bg-[#102a50]/[0.04] p-6 sm:p-8"
            >
              <div className="mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Key Takeaways
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-navy tracking-tight m-0">
                  The short version
                </h2>
              </div>
              <ul className="space-y-3.5 list-none p-0 m-0">
                {post.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] sm:text-base font-medium text-navy/90 leading-[1.55]">
                    <HiOutlineCheck className="h-4 w-4 text-slate-400 stroke-2 mt-1 shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* =========================================================================
                TECHNICAL BENCHMARKS & SPECS TABLE (Proper Structured Grid Table)
                ========================================================================= */}
            {post.specifications && post.specifications.length > 0 && (
              <section aria-label="Technical specifications" className="my-10">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Technical Benchmarks
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-navy tracking-tight m-0">
                      Dubai service standards at a glance
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 shrink-0">
                    DEWA | SIRA aligned
                  </span>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-none bg-white shadow-2xs">
                  <table className="w-full text-left border-collapse m-0">
                    <thead>
                      <tr className="bg-[#102a50]/[0.04] border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                        <th scope="col" className="px-4 sm:px-6 py-3.5 border-r border-slate-200 font-bold w-1/2">
                          Standard / Metric
                        </th>
                        <th scope="col" className="px-4 sm:px-6 py-3.5 font-bold w-1/2">
                          Benchmark Value
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {post.specifications.map((spec, i) => (
                        <tr
                          key={i}
                          className="hover:bg-slate-50/80 transition-colors odd:bg-white even:bg-[#102a50]/[0.02]"
                        >
                          <td className="px-4 sm:px-6 py-3.5 font-medium text-slate-700 border-r border-slate-200 align-middle">
                            {spec.label}
                          </td>
                          <td className="px-4 sm:px-6 py-3.5 font-bold text-navy align-middle">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t border-slate-200 bg-slate-50/80">
                        <td
                          colSpan={2}
                          className="px-4 sm:px-6 py-2.5 text-xs text-slate-500 font-normal leading-normal"
                        >
                          Values reflect Homzcare technical benchmarks across Dubai residential properties.
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </section>
            )}

            {/* =========================================================================
                ARTICLE BODY SECTIONS WITH HEADINGS & INTERNAL LINKS
                ========================================================================= */}
            <div className="prose max-w-none text-slate-700">
              {post.content.map((sec, i) => (
                <section key={i} className="mb-10">
                  <h2>{sec.h2}</h2>
                  {sec.h3 && <h3>{sec.h3}</h3>}

                  {sec.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}

                  {sec.listItems && sec.listItems.length > 0 && (
                    <ul className="my-4 space-y-2">
                      {sec.listItems.map((item, k) => (
                        <li key={k}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {/* Contextual SEO Internal Link */}
                  {sec.internalLink && (
                    <div className="my-5 p-4 rounded-none bg-[#102a50]/[0.04] border border-slate-900/10 flex items-center justify-between gap-4">
                      <div className="text-sm font-medium text-slate-800">
                        <span className="font-bold text-navy block sm:inline mr-2">Recommended Service:</span>
                        <span>{sec.internalLink.text}</span>
                      </div>
                      <Link
                        href={sec.internalLink.href}
                        className="shrink-0 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-navy hover:text-green transition-colors"
                      >
                        <span>{sec.internalLink.label}</span>
                        <HiOutlineArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* =========================================================================
                INLINE EDITORIAL IMAGE WITH DESCRIPTIVE CAPTION
                ========================================================================= */}
            {post.inlineImage && (
              <figure className="my-10 overflow-hidden rounded-none border border-slate-900/10 bg-slate-50">
                <div className="relative aspect-video w-full">
                  <Image
                    src={post.inlineImage.url}
                    alt={post.inlineImage.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-3.5 sm:p-4 text-xs sm:text-sm text-slate-600 italic bg-white border-t border-slate-100">
                  {post.inlineImage.caption}
                </figcaption>
              </figure>
            )}

            {/* =========================================================================
                PULL QUOTE BLOCK (Soft Tinted Editorial Pull Quote)
                ========================================================================= */}
            {post.pullQuote && (
              <figure className="my-10 border border-slate-900/10 border-l-[3px] border-l-emerald-600 bg-[#102a50]/[0.04] p-6 sm:p-7 rounded-none relative">
                <blockquote>
                  <p className="text-base sm:text-lg font-medium text-navy/95 leading-relaxed m-0">
                    “{post.pullQuote.quote}”
                  </p>
                </blockquote>
                <figcaption className="mt-3.5 pt-3 border-t border-slate-900/10 text-xs sm:text-sm text-slate-500 font-normal">
                  <span className="font-bold text-navy">{post.pullQuote.author}</span>
                  {post.pullQuote.role && <span> &bull; {post.pullQuote.role}</span>}
                </figcaption>
              </figure>
            )}

            {/* =========================================================================
                PRO TIP / CALLOUT BOX (Soft Green Tint Editorial Note Block)
                ========================================================================= */}
            {post.proTip && (
              <aside
                aria-label="Maintenance Tip"
                className="my-10 border border-slate-900/10 border-l-4 border-l-emerald-600 bg-[#16a34a]/[0.06] p-6 rounded-none flex items-start gap-3.5"
              >
                <HiOutlineSparkles className="h-4 w-4 text-emerald-700 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800/80 block mb-1">
                    Maintenance Tip
                  </span>
                  <h3 className="text-base font-bold text-navy m-0 mb-1.5">
                    {post.proTip.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-700 leading-relaxed m-0">
                    {post.proTip.text}
                  </p>
                </div>
              </aside>
            )}

            {/* =========================================================================
                GEO & SEO FAQ SECTION (Structured Data Matched)
                ========================================================================= */}
            {post.faqs && post.faqs.length > 0 && (
              <section aria-label="Frequently asked questions" className="my-12 pt-8 border-t border-slate-200">
                <h2 className="text-2xl font-black text-navy tracking-tight mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3.5">
                  {post.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/50 open:bg-white open:shadow-xs transition-all"
                    >
                      <summary className="flex cursor-pointer items-center justify-between p-5 font-bold text-navy hover:text-emerald-600 transition-colors list-none">
                        <span className="text-base sm:text-[16px] pr-4">{faq.q}</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-500 group-open:rotate-180 group-open:bg-navy group-open:text-white transition-all">
                          <HiOutlineChevronDown className="h-4 w-4" />
                        </span>
                      </summary>
                      <div className="px-5 pb-5 pt-1 text-sm sm:text-[15px] font-medium text-slate-700 leading-relaxed border-t border-slate-100/60">
                        {faq.a}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* =========================================================================
                END-OF-ARTICLE HOMZCARE CTA BANNER (Editorial Deep Navy Surface)
                ========================================================================= */}
            <div className="my-10 rounded-none bg-navy text-white p-7 sm:p-10 text-center relative border border-slate-800/80">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-300 block">
                HOMZCARE TECHNICAL SERVICES | DUBAI, UAE
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2.5 mb-3 leading-snug max-w-xl mx-auto">
                Need Professional Assistance at Your Villa or Home?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-6 leading-relaxed font-normal">
                Speak directly with certified technicians for same-day dispatch and transparent, itemized estimates.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-green hover:bg-green/90 text-white font-bold text-xs uppercase tracking-wider transition-all rounded-none"
                >
                  <span>Request Free Site Quote</span>
                  <HiOutlineArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs uppercase tracking-wider transition-all rounded-none"
                >
                  <HiOutlinePhone className="h-4 w-4" />
                  <span>Call {siteConfig.phone.primaryDisplay}</span>
                </a>
              </div>
            </div>

            {/* =========================================================================
                AUTHOR BIO CARD (Clean Editorial Hierarchy)
                ========================================================================= */}
            <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="h-14 w-14 shrink-0 rounded-full bg-navy text-white font-bold text-xl flex items-center justify-center border border-slate-200 overflow-hidden shadow-xs">
                {post.author.name.charAt(0)}
              </div>
              <div className="text-center sm:text-left">
                <h4 className="text-lg font-bold text-navy m-0">{post.author.name}</h4>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed font-normal m-0">
                  {post.author.bio}
                </p>
                <p className="mt-2.5 text-xs text-slate-500 font-normal m-0">
                  <span className="font-bold text-navy">Specialties: </span>
                  {post.author.expertise}
                </p>
              </div>
            </div>
          </main>

          {/* =========================================================================
              3. DESKTOP STICKY SIDEBAR (Floating Share & Related Links)
              ========================================================================= */}
          <aside className="hidden lg:block sticky top-28 space-y-6 w-[300px]">
            {/* Sticky Share Module */}
            <div className="bg-[#102a50]/[0.04] border border-slate-900/10 p-6 rounded-none">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 pb-2.5 border-b border-slate-900/10 m-0">
                Share
              </h3>
              <ul className="divide-y divide-slate-900/10 list-none p-0 m-0">
                <li>
                  <a
                    href={shareWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 px-2 text-sm font-medium text-slate-700 hover:text-navy hover:bg-[#102a50]/[0.05] transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <FaWhatsapp className="h-4 w-4 text-slate-500 group-hover:text-navy transition-colors" />
                      <span>Share on WhatsApp</span>
                    </div>
                    <HiOutlineArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-navy transition-colors" />
                  </a>
                </li>
                <li>
                  <a
                    href={shareLinkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 px-2 text-sm font-medium text-slate-700 hover:text-navy hover:bg-[#102a50]/[0.05] transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <FaLinkedinIn className="h-4 w-4 text-slate-500 group-hover:text-navy transition-colors" />
                      <span>Share on LinkedIn</span>
                    </div>
                    <HiOutlineArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-navy transition-colors" />
                  </a>
                </li>
                <li>
                  <a
                    href={shareXUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 px-2 text-sm font-medium text-slate-700 hover:text-navy hover:bg-[#102a50]/[0.05] transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <FaXTwitter className="h-4 w-4 text-slate-500 group-hover:text-navy transition-colors" />
                      <span>Share on X</span>
                    </div>
                    <HiOutlineArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-navy transition-colors" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="flex items-center justify-between w-full py-3 px-2 text-sm font-medium text-slate-700 hover:text-navy hover:bg-[#102a50]/[0.05] transition-colors group text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <HiOutlineShare className="h-4 w-4 text-slate-500 group-hover:text-navy transition-colors" />
                      <span>{copied ? "Copied" : "Copy article link"}</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-400 group-hover:text-navy">
                      {copied ? "✓" : "Copy"}
                    </span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Quick Contact Widget */}
            <div className="bg-[#102a50]/[0.04] border border-slate-900/10 p-6 rounded-none">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-1.5">
                24/7 Dubai Dispatch
              </p>
              <h3 className="text-lg font-bold text-navy leading-snug mb-2">
                Have questions about {post.category}?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Our certified technicians are on-call across Dubai communities with 30-minute rapid arrival.
              </p>
              <a
                href={`tel:${siteConfig.phone.primary}`}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-green hover:bg-green/90 text-white font-bold text-xs uppercase tracking-wider transition-colors rounded-none"
              >
                <HiOutlinePhone className="h-4 w-4" />
                <span>Call Now: {siteConfig.phone.primaryDisplay}</span>
              </a>
              <p className="text-[11px] text-slate-500 text-center mt-3 mb-0">
                Average response time: 30 to 45 minutes
              </p>
            </div>
          </aside>
        </div>

        {/* =========================================================================
            4. RELATED POSTS SECTION (Structured Grid)
            ========================================================================= */}
        {relatedPosts && relatedPosts.length > 0 && (
          <section aria-label="Related guides" className="mt-16 sm:mt-20 pt-12 border-t border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-emerald-600 block">
                  Keep Reading
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-navy tracking-tight mt-1">
                  Related Technical Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy hover:text-green transition-colors"
              >
                <span>View All Articles</span>
                <HiOutlineArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-slate-200/80 hover:border-emerald-500/50 shadow-xs hover:shadow-md transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={item.featuredImage.url}
                      alt={item.featuredImage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy/80 backdrop-blur-sm text-white text-[10px] font-black uppercase tracking-wider">
                      {item.category}
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2 font-medium">
                      <span>{item.readTime}</span>
                      <span>&bull;</span>
                      <span>{new Date(item.publishDate).toLocaleDateString("en-GB", { month: "short", day: "numeric" })}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-navy group-hover:text-emerald-600 transition-colors leading-snug mb-2 flex-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {item.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy group-hover:text-green mt-auto">
                      Read Guide <HiOutlineArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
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
