import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Homzcare (HomeCare Dubai) terms and conditions covering AC maintenance, residential cleaning, smart home automation, and property maintenance across Palm Jumeirah, Dubai Springs, and Dubai.",
  alternates: { canonical: "/terms-conditions" },
  openGraph: {
    title: "Terms & Conditions",
    description:
      "Terms and conditions for AC maintenance, residential cleaning, and smart home technical services provided by Homzcare in Dubai, UAE.",
    url: `${siteConfig.url}/terms-conditions`,
    siteName: siteConfig.name,
    images: [{ url: `${siteConfig.url}/og-image.jpg`, width: 1200, height: 630, alt: "Homzcare Terms and Conditions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions",
    description: "Homzcare terms and conditions for services provided in Dubai, UAE.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Terms & Conditions", url: `${siteConfig.url}/terms-conditions` },
          ]),
        ]}
      />

      <section className="bg-transparent border-b border-line">
        <div className="container-x py-12 md:py-16">
          <h1 className="h-title">Terms &amp; Conditions</h1>
          <p className="text-sm text-ink-mute mt-2">Last updated: 1 January 2025</p>
        </div>
      </section>

      <section className="section bg-transparent">
        <div className="container-x max-w-3xl prose bg-white/95 p-6 sm:p-10 rounded-3xl border border-line shadow-xs">
          <p>
            These Terms govern your use of www.homzcare.ae and any service provided by Homzcare
            Smart Home Technical Services (&ldquo;Homzcare&rdquo;, &ldquo;HomeCare Dubai&rdquo;). By using our website or engaging our
            services, you agree to these Terms.
          </p>

          <h2>1. Services</h2>
          <p>
            Homzcare provides AC maintenance and duct cleaning, residential and deep cleaning, smart home automation, CCTV, electrical, plumbing, handyman, and home
            maintenance services across Palm Jumeirah, Dubai Springs, and surrounding Dubai communities. Service scope, pricing, and warranty are
            defined in the written quote or annual maintenance contract provided to the customer.
          </p>

          <h2>2. Quotes and payment</h2>
          <p>
            Quotes are valid for 14 days unless stated otherwise. Work begins only after written
            or WhatsApp approval. Payment terms are specified on the invoice. Late payments may
            incur surcharges.
          </p>

          <h2>3. Cancellations</h2>
          <p>
            You can cancel a scheduled visit up to 2 hours before the slot without charge.
            Same-day cancellations after that may incur a callout fee.
          </p>

          <h2>4. Warranty</h2>
          <p>
            We provide a workmanship warranty as specified in your quote. Manufacturer warranties
            on supplied parts are passed through to the customer.
          </p>

          <h2>5. Liability</h2>
          <p>
            Homzcare carries public liability insurance for on-site work. We are not liable for
            pre-existing issues, third-party products not supplied by us, or issues caused by
            unauthorized modifications after handover.
          </p>

          <h2>6. Access and safety</h2>
          <p>
            The customer is responsible for providing safe access to the property, including
            clearances, parking, and authorization for technicians to enter.
          </p>

          <h2>7. Governing law</h2>
          <p>These Terms are governed by the laws of the United Arab Emirates and the Emirate of Dubai.</p>

          <h2>8. Contact</h2>
          <p>
            Homzcare Smart Home Technical Services<br />
            {siteConfig.address.full}<br />
            {siteConfig.email}<br />
            {siteConfig.phone.primaryDisplay}
          </p>
        </div>
      </section>
    </>
  );
}
