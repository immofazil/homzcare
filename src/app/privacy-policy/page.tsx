import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Homzcare (HomeCare Dubai) privacy policy explaining how we collect, use, and protect personal data for AC maintenance, residential cleaning, and smart home services in Dubai.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy",
    description:
      "How Homzcare Smart Home Technical Services collects, uses, and protects your personal information in Dubai, UAE.",
    url: `${siteConfig.url}/privacy-policy`,
    siteName: siteConfig.name,
    images: [{ url: `${siteConfig.url}/og-image.jpg`, width: 1200, height: 630, alt: "Homzcare Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy",
    description: "How Homzcare collects, uses, and protects your personal information in Dubai, UAE.",
    images: [`${siteConfig.url}/og-image.jpg`],
  },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Privacy Policy", url: `${siteConfig.url}/privacy-policy` },
          ]),
        ]}
      />

      <section className="bg-transparent border-b border-line">
        <div className="container-x py-12 md:py-16">
          <h1 className="h-title">Privacy Policy</h1>
          <p className="text-sm text-ink-mute mt-2">Last updated: 1 January 2025</p>
        </div>
      </section>

      <section className="section bg-transparent">
        <div className="container-x max-w-3xl prose bg-white/95 p-6 sm:p-10 rounded-3xl border border-line shadow-xs">
          <p>
            This Privacy Policy explains how Homzcare Smart Home Technical Services (&ldquo;Homzcare&rdquo;,
            &ldquo;HomeCare Dubai&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, and protects your information when you visit
            www.homzcare.ae, contact us, or book AC maintenance, residential cleaning, or smart home services across Palm Jumeirah, Dubai Springs, and Dubai, UAE.
          </p>

          <h2>1. Information we collect</h2>
          <p>We collect information you give us directly, including:</p>
          <ul>
            <li>Name, phone number, email address, and property address</li>
            <li>Service requests, messages, and photos you send us</li>
            <li>Property type, preferred dates, and project details</li>
          </ul>
          <p>We also collect limited technical information automatically:</p>
          <ul>
            <li>IP address (hashed) and user agent</li>
            <li>Pages visited and referring pages</li>
            <li>Basic device and browser information</li>
          </ul>

          <h2>2. How we use your information</h2>
          <ul>
            <li>To respond to your enquiries and provide quotes</li>
            <li>To deliver and invoice for our services</li>
            <li>To improve our website and customer experience</li>
            <li>To send service updates, confirmations, and reminders</li>
            <li>To comply with UAE legal and regulatory requirements</li>
          </ul>

          <h2>3. Sharing your information</h2>
          <p>
            We do not sell your personal data. We only share what is needed to operate our
            business, including with our technicians, payment processors, and IT service
            providers. Where required, we share data with UAE authorities.
          </p>

          <h2>4. Data retention</h2>
          <p>
            We keep enquiry and service records for as long as needed to provide our services
            and meet legal obligations. Marketing communications include an unsubscribe link.
          </p>

          <h2>5. Your rights</h2>
          <p>You can request to access, correct, or delete your personal data by emailing {siteConfig.email}.</p>

          <h2>6. Security</h2>
          <p>
            We use reasonable technical and organizational safeguards to protect your data. No
            system is 100% secure, but we work to keep your information safe.
          </p>

          <h2>7. Contact</h2>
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
