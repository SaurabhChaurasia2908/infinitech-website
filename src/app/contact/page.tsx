import ContactDetails from "@/components/contact/ContactDetails";
import ContactHero from "@/components/contact/ContactHero";
import ContactMap from "@/components/contact/ContactMap";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `Contact Us | ${SITE_NAME}`,
  description:
    "Talk to Infinitech for admissions, demo bookings, corporate training and partnerships. Visit our Mumbai centre in Mulund West.",
  keywords:
    "Contact Infinitech, Infinitech Mumbai, Mulund training institute, book demo class",
  robots: "index, follow",
  openGraph: {
    title: `Contact Us | ${SITE_NAME}`,
    description:
      "Talk to our team — admissions, demo bookings, corporate training and partnerships.",
    type: "website",
    url: `${SITE_URL}/contact`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact Us | ${SITE_NAME}`,
    description:
      "Talk to our team — admissions, demo bookings, corporate training and partnerships.",
  },
};

export default function ContactPage() {
  return (
    <main className="bg-white">
      <ContactHero />
      <ContactDetails />
      <ContactMap />
    </main>
  );
}
