import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { blogPosts } from "@/lib/data";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { HiOutlineArrowRight, HiOutlineClock } from "react-icons/hi2";

export const metadata: Metadata = {
  title: "Homzcare Blog | Smart Home & Maintenance Guides for Dubai",
  description:
    "Practical guides for Dubai homeowners: CCTV security, smart home automation, AC servicing, plumbing, and handyman tips by certified specialists.",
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

      <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-slate-950/40 to-slate-950/90" aria-hidden="true" />
        <div className="container-x relative z-10 max-w-4xl text-center mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Homzcare Technical Guides & Insights
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200/90 max-w-2xl mx-auto leading-relaxed font-medium">
            Expert engineering guides for Dubai villas and apartments: CCTV regulations, smart automation ROI, Wi-Fi mesh heatmapping, and preventative HVAC maintenance.
          </p>
        </div>
      </section>

      <section className="section bg-slate-50/60 overflow-hidden">
        <div className="container-x">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {blogPosts.map((p, idx) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className={`reveal delay-${((idx % 3) + 1) * 100} group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-slate-200/80 hover:border-emerald-500/50 shadow-xs hover:shadow-lg transition-all duration-300`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={p.featuredImage.url}
                    alt={p.featuredImage.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-navy/85 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider border border-white/10">
                    {p.category}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2.5 font-medium">
                    <span className="flex items-center gap-1">
                      <HiOutlineClock className="h-3.5 w-3.5 text-emerald-600" />
                      {p.readTime}
                    </span>
                    <span>&bull;</span>
                    <span>{new Date(p.publishDate).toLocaleDateString("en-GB", { month: "short", day: "numeric", year: "numeric" })}</span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-black text-navy group-hover:text-emerald-600 transition-colors leading-snug mb-2.5">
                    {p.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-6 flex-1 font-medium">
                    {p.excerpt}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <span className="text-xs font-bold text-slate-500">
                      By {p.author.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy group-hover:text-green">
                      Read Guide <HiOutlineArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
