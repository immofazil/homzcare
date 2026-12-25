import { siteConfig } from "@/lib/site-config";

export function CTASection() {
  return (
    <section className="bg-navy text-white overflow-hidden border-t border-white/10">
      <div className="reveal container-x py-14 md:py-18 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight font-heading">
          Do you need expert property maintenance services?
        </h2>
        <p className="mt-3.5 text-white/80 max-w-2xl mx-auto text-base sm:text-lg font-sans leading-relaxed">
          Your dream home, our expert touch. Call or WhatsApp Mr. Rizwan Nasir today for fast dispatch.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3.5 justify-center items-center">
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
