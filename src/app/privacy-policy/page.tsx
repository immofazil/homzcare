import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, localBusinessSchema } from "@/components/json-ld";
import { LegalPageLayout, type LegalSection } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Homzcare privacy policy explaining how we collect, use, and protect personal data for AC maintenance, residential cleaning, and smart home services in Dubai.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy",
    description:
      "How Homzcare collects, uses, and protects your personal information in Dubai, UAE.",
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

const privacySections: LegalSection[] = [
  {
    number: "1",
    title: "Information we collect",
    content: (
      <>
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
      </>
    ),
  },
  {
    number: "2",
    title: "How we use your information",
    content: (
      <ul>
        <li>To respond to your enquiries and provide quotes</li>
        <li>To deliver and invoice for our services</li>
        <li>To improve our website and customer experience</li>
        <li>To send service updates, confirmations, and reminders</li>
        <li>To comply with UAE legal and regulatory requirements</li>
      </ul>
    ),
  },
  {
    number: "3",
    title: "Cookies and consent",
    content: (
      <>
        <p>
          We use a small set of cookies and browser storage so the website works reliably and remembers
          your privacy choice. When you visit our site, you can choose to accept all cookies, allow
          only essential cookies, or decline optional cookies.
        </p>
        <ul>
          <li>
            <strong>Essential cookies:</strong> Required for core site functionality and storing your
            cookie consent preference.
          </li>
          <li>
            <strong>Optional cookies:</strong> Used only when you choose Accept all to remember
            convenience preferences and help us understand how visitors use the site.
          </li>
        </ul>
        <p>
          You can update or withdraw your choice at any time using the button below or the Cookies link
          in the footer.
        </p>
      </>
    ),
  },
  {
    number: "4",
    title: "Sharing your information",
    content: (
      <p>
        We do not sell your personal data. We only share what is needed to operate our business,
        including with our technicians, payment processors, and IT service providers. Where required,
        we share data with UAE authorities.
      </p>
    ),
  },
  {
    number: "5",
    title: "Data retention",
    content: (
      <p>
        We keep enquiry and service records for as long as needed to provide our services and meet
        legal obligations. Marketing communications include an unsubscribe link.
      </p>
    ),
  },
  {
    number: "6",
    title: "Your rights",
    content: (
      <p>
        You can request to access, correct, or delete your personal data by emailing{" "}
        <a
          href={`mailto:${siteConfig.email}`}
          className="font-semibold text-[#10254D] underline underline-offset-2 hover:text-[#1F7A35] transition-colors"
        >
          {siteConfig.email}
        </a>
        .
      </p>
    ),
  },
  {
    number: "7",
    title: "Security",
    content: (
      <p>
        We use reasonable technical and organizational safeguards to protect your data. No system is
        100% secure, but we work to keep your information safe.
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

      <LegalPageLayout
        title="Privacy Policy"
        subtitle="How Homzcare collects, uses, and protects your personal information when you visit our website or book a service in Dubai."
        intro={
          <p>
            This Privacy Policy explains how Homzcare collects, uses, and protects your information
            when you visit www.homzcare.ae, contact us, or book AC maintenance, residential cleaning,
            or smart home services across Palm Jumeirah, Dubai Springs, and Dubai, UAE.
          </p>
        }
        sections={privacySections}
        showCookieControls
      />
    </>
  );
}
