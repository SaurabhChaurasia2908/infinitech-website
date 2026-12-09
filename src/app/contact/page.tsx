import ContactDetails from "@/components/contact/ContactDetails";
import ContactHero from "@/components/contact/ContactHero";
import ContactMap from "@/components/contact/ContactMap";
import JsonLd from "@/components/seo/JsonLd";
import {
  SEO_CONFIG,
  buildBreadcrumbSchema,
  buildPageMetadata,
  canonicalUrl,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Infinitech Mumbai | Book a Free IT Demo Class",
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

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${canonicalUrl("/contact")}#contactpage`,
  url: canonicalUrl("/contact"),
  name: "Contact Infinitech Training Institute",
  description:
    "Reach Infinitech Training Institute in Mulund West, Mumbai for admissions, free demo classes, corporate training, and partnerships.",
  dateModified: SEO_CONFIG.lastUpdated,
  mainEntity: {
    "@id": `${SEO_CONFIG.siteUrl}/#organization`,
  },
};

export default function ContactPage() {
  return (
    <main className="bg-white">
      <JsonLd data={contactPageSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <ContactHero />
      <ContactDetails />
      <ContactMap />
    </main>
  );
}
