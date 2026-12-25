import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { LegalPageLayout, type LegalSection } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Homzcare terms and conditions covering AC maintenance, residential cleaning, smart home automation, and property maintenance across Palm Jumeirah, Dubai Springs, and Dubai.",
  alternates: { canonical: "/terms-conditions" },
  openGraph: {
    title: "Terms & Conditions",
    description:
      "Terms and conditions for AC maintenance, residential cleaning, and smart home services provided by Homzcare in Dubai, UAE.",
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

const termsSections: LegalSection[] = [
  {
    number: "1",
    title: "Services",
    content: (
      <p>
        Homzcare provides AC maintenance and duct cleaning, residential and deep cleaning, smart home
        automation, CCTV, electrical, plumbing, handyman, and home maintenance services across Palm
        Jumeirah, Dubai Springs, and surrounding Dubai communities. Service scope and pricing are
        defined in the written quote or annual maintenance contract provided to the customer.
      </p>
    ),
  },
  {
    number: "2",
    title: "Quotes and payment",
    content: (
      <p>
        Quotes are valid for 14 days unless stated otherwise. Work begins only after written or
        WhatsApp approval. Payment terms are specified on the invoice. Late payments may incur
        surcharges.
      </p>
    ),
  },
  {
    number: "3",
    title: "Cancellations",
    content: (
      <p>
        You can cancel a scheduled visit up to 2 hours before the slot without charge. Same-day
        cancellations after that may incur a callout fee.
      </p>
    ),
  },
  {
    number: "4",
    title: "Workmanship",
    content: (
      <p>
        All work is carried out in line with the scope approved in your written quote. Manufacturer
        terms on supplied parts are passed through directly to the customer.
      </p>
    ),
  },
  {
    number: "5",
    title: "Liability",
    content: (
      <p>
        Homzcare carries public liability insurance for on-site work. We are not liable for
        pre-existing issues, third-party products not supplied by us, or issues caused by
        unauthorized modifications after handover.
      </p>
    ),
  },
  {
    number: "6",
    title: "Access and safety",
    content: (
      <p>
        The customer is responsible for providing safe access to the property, including clearances,
        parking, and authorization for technicians to enter.
      </p>
    ),
  },
  {
    number: "7",
    title: "Governing law",
    content: (
      <p>
        These Terms are governed by the laws of the United Arab Emirates and the Emirate of Dubai.
      </p>
    ),
  },
  {
    number: "8",
    title: "Contact",
    content: (
      <p>
        Homzcare
        <br />
        {siteConfig.address.full}
        <br />
        {siteConfig.email}
        <br />
        {siteConfig.phone.primaryDisplay}
      </p>
    ),
  },
];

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

      <LegalPageLayout
        title="Terms & Conditions"
        subtitle="The terms governing use of our website and any residential maintenance, cleaning, or smart home service delivered by Homzcare in Dubai."
        intro={
          <p>
            These Terms govern your use of www.homzcare.ae and any service provided by Homzcare. By
            using our website or engaging our services, you agree to these Terms.
          </p>
        }
        sections={termsSections}
      />
    </>
  );
}
