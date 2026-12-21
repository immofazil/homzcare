import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { areas, serviceBySlug } from "@/lib/data";
import { HiStar } from "react-icons/hi2";

export function ServiceTile({ slug }: { slug: string }) {
  const s = serviceBySlug(slug);
  if (!s) return null;
  return (
    <Link
      href={`/services/${s.slug}`}
      className="card flex flex-col h-full group"
    >
      <h3 className="text-[17px] font-bold text-navy mb-1.5">{s.shortName}</h3>
      <p className="text-sm text-ink-soft leading-relaxed mb-4 flex-1">{s.tagline}</p>
      <span className="inline-flex items-center text-sm font-semibold text-blue">
        Learn more
      </span>
    </Link>
  );
}

export function WhyCard({
  title,
  body,
}: {
  title: string;
  body: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="card">
      <h3 className="text-[17px] font-bold text-navy mb-1.5">{title}</h3>
      <p className="text-sm text-ink-soft leading-relaxed">{body}</p>
    </div>
  );
}

export function ProcessStep({ step, title, desc }: { step: string; title: string; desc: string }) {
  return (
    <div className="relative pl-12">
      <div className="absolute left-0 top-0 h-9 w-9 inline-flex items-center justify-center rounded-full bg-blue text-white font-bold text-sm">
        {step}
      </div>
      <h4 className="text-[16px] font-bold text-navy">{title}</h4>
      <p className="text-sm text-ink-soft mt-1">{desc}</p>
    </div>
  );
}

export function CTASection() {
  return (
    <section className="bg-navy text-white overflow-hidden border-t border-white/10">
      <div className="container-x py-14 md:py-18 text-center">
        <h2 className="reveal delay-100 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight font-heading">
          Do you need expert property maintenance services?
        </h2>
        <p className="reveal delay-200 mt-3.5 text-white/80 max-w-2xl mx-auto text-base sm:text-lg font-sans leading-relaxed">
          Your dream home, our expert touch. Call or WhatsApp Mr. Rizwan Nasir today for fast dispatch.
        </p>
        <div className="reveal delay-300 mt-8 flex flex-col sm:flex-row gap-3.5 justify-center items-center">
          <a
            href={`tel:${siteConfig.phone.primary}`}
            className="btn btn-primary font-heading font-bold !py-3.5 !px-7 text-sm sm:text-base rounded-xl shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center"
          >
            Call Now: {siteConfig.phone.primaryDisplay}
          </a>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-white text-navy hover:bg-slate-100 font-heading font-bold !py-3.5 !px-7 text-sm sm:text-base rounded-xl shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export {
  OfficialTrustBanner,
  OfficialTrustCards,
  HeroTrustBadges,
  ShieldIcon,
  QualityRosetteIcon,
  Support24Icon,
} from "@/components/trust-banner";

export function StepCard({
  num,
  title,
  desc,
}: {
  num: number;
  title: string;
  desc: string;
}) {
  return (
    <div className="card h-full">
      <div className="flex items-center gap-3 mb-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue text-white font-bold text-sm">
          {num}
        </span>
        <h3 className="font-bold text-navy">{title}</h3>
      </div>
      <p className="text-sm text-ink-soft mt-1">{desc}</p>
    </div>
  );
}

export function TrustStrip() {
  const items = [
    { text: "SAFE. SMART. SERVED.", icon: "shield" },
    { text: "QUALITY SOLUTIONS", icon: "quality" },
    { text: "24/7 SUPPORT", icon: "support" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] font-bold tracking-wider text-navy uppercase">
      {items.map((i) => (
        <span key={i.text}>
          {i.text}
        </span>
      ))}
    </div>
  );
}

export function RelatedServices({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => serviceBySlug(s)).filter(Boolean) as NonNullable<ReturnType<typeof serviceBySlug>>[];
  if (items.length === 0) return null;
  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {items.map((s) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}`}
          className="card flex flex-col justify-between"
        >
          <div>
            <h4 className="text-[15px] font-bold text-navy">{s.shortName}</h4>
            <p className="text-[13px] text-ink-soft mt-1">{s.tagline}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function AreaLinks() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {areas.map((a) => (
        <div
          key={a.slug}
          className="text-sm text-navy font-semibold px-3.5 py-2.5 rounded-lg border border-line bg-white shadow-2xs text-center"
        >
          {a.name}
        </div>
      ))}
    </div>
  );
}

export function TestimonialCard({
  name,
  area,
  text,
}: {
  name: string;
  area: string;
  text: string;
}) {
  return (
    <div className="card h-full">
      <div className="flex items-center gap-1 text-gold mb-3" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <HiStar key={i} className="h-4 w-4" aria-hidden="true" />
        ))}
      </div>
      <p className="text-[15px] text-ink leading-relaxed">&ldquo;{text}&rdquo;</p>
      <div className="mt-4 text-sm flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-navy">{name}</span>
        <span className="text-ink-mute">{area}</span>
      </div>
    </div>
  );
}
