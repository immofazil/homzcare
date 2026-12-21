import { siteConfig } from "@/lib/site-config";

export function HomeContactCard() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden border border-line bg-white shadow-sm">
        {/* Left Panel: Office Details & Operating Hours */}
        <div className="md:col-span-5 bg-navy text-white p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight font-heading text-white">
              Dubai Dispatch Office
            </h3>
            <p className="text-sm text-white/80 mt-2 leading-relaxed">
              Licensed HomeCare and smart home engineers serving private villas in Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha, and Palm Jumeirah.
            </p>

            <div className="mt-7 space-y-5 text-sm text-white/90">
              <div>
                <div className="font-semibold text-white">Head Office</div>
                <div className="text-white/80 text-xs sm:text-sm mt-0.5">
                  {siteConfig.address.full}
                </div>
              </div>

              <div>
                <div className="font-semibold text-white">Operating Hours</div>
                <div className="text-white/80 text-xs sm:text-sm mt-0.5">
                  {siteConfig.hours.weekday}
                </div>
                <div className="text-white/80 text-xs sm:text-sm">
                  {siteConfig.hours.sunday}
                </div>
              </div>

              <div>
                <div className="font-semibold text-white">Emergency Dispatch</div>
                <div className="text-white/80 text-xs sm:text-sm mt-0.5">
                  24/7 Emergency Support Available
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 mt-6 border-t border-white/15 text-xs text-white/75 leading-relaxed">
            Fixed written quotes provided before any maintenance, cleaning, or installation work begins.
          </div>
        </div>

        {/* Right Panel: Direct Contact Actions Only */}
        <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-center bg-white">
          <h3 className="text-xl sm:text-2xl font-bold text-navy tracking-tight font-heading">
            Speak With Our Team Directly
          </h3>
          <p className="text-sm sm:text-base text-ink-soft mt-2.5 leading-relaxed max-w-lg">
            Reach a licensed Homzcare coordinator immediately by WhatsApp or phone for AC maintenance, residential cleaning, or smart home support.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary !py-3.5 !px-6 text-sm sm:text-base font-bold rounded-xl shadow-xs inline-flex items-center justify-center"
            >
              Chat on WhatsApp
            </a>

            <a
              href={`tel:${siteConfig.phone.primary}`}
              className="btn btn-outline !py-3.5 !px-6 text-sm sm:text-base font-bold rounded-xl inline-flex items-center justify-center"
            >
              Call {siteConfig.phone.primaryDisplay}
            </a>
          </div>

          <p className="mt-6 text-xs text-ink-mute leading-relaxed">
            Direct desk contact: {siteConfig.contactPerson}. Average 30-minute response across Dubai communities.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HomeContactCard;
