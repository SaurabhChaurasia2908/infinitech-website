import ContactDetails from "@/components/contact/ContactDetails";
import ContactHero from "@/components/contact/ContactHero";
import ContactMap from "@/components/contact/ContactMap";
import HomeFaq from "@/components/home/HomeFaq";
import JsonLd from "@/components/seo/JsonLd";
import { CONTACT_FAQ_ITEMS } from "@/lib/faq";
import {
  SEO_CONFIG,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  canonicalUrl,
} from "@/lib/seo";
import "@/styles/contact.scss";

export const metadata = buildPageMetadata({
  title: "Contact Our IT Training Institute in Mulund West | Infinitech",
  description:
    "Contact Infinitech Training Institute in Mulund West, Mumbai for IT course admissions, free demo classes, corporate training, and career counseling.",
  path: "/contact",
  keywords: [
    "Contact Infinitech",
    "Infinitech Mumbai",
    "Mulund West IT training institute",
    "book free demo class",
    "IT course enquiry Mumbai",
  ],
});

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Manisha+Corporate+Park+Mulund+West+Mumbai";

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${canonicalUrl("/contact")}#contactpage`,
  url: canonicalUrl("/contact"),
  name: "Contact Our IT Training Institute in Mulund West",
  description:
    "Reach Infinitech Training Institute in Mulund West, Mumbai for admissions, free demo classes, corporate training, and partnerships.",
  dateModified: SEO_CONFIG.lastUpdated,
  mainEntity: {
    "@type": "EducationalOrganization",
    "@id": `${SEO_CONFIG.siteUrl}/#organization`,
    name: SEO_CONFIG.legalName,
    telephone: SEO_CONFIG.contact.phone,
    email: SEO_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SEO_CONFIG.contact.streetAddress,
      addressLocality: SEO_CONFIG.contact.addressLocality,
      addressRegion: SEO_CONFIG.contact.addressRegion,
      postalCode: SEO_CONFIG.contact.postalCode,
      addressCountry: SEO_CONFIG.contact.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SEO_CONFIG.contact.geo.latitude,
      longitude: SEO_CONFIG.contact.geo.longitude,
    },
    hasMap: mapUrl,
  },
};

export default function ContactPage() {
  return (
    <main className="bg-white">
      <JsonLd data={contactPageSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd data={buildFaqSchema(CONTACT_FAQ_ITEMS)} />
      <ContactHero />
      <ContactDetails />
      <ContactMap />
      <HomeFaq items={CONTACT_FAQ_ITEMS} />
    </main>
  );
}
