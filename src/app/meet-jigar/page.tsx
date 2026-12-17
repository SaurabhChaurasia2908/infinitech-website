import MeetJigarExperience from "@/components/meet-jigar/MeetJigarExperience";
import MeetJigarHero from "@/components/meet-jigar/MeetJigarHero";
import MeetJigarVision from "@/components/meet-jigar/MeetJigarVision";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFounderPersonSchema,
  buildPageMetadata,
} from "@/lib/seo";
import "@/styles/meet-jigar.scss";

export const metadata = buildPageMetadata({
  title: "Meet Jigar Pandya | Founder & Lead IT Mentor at Infinitech",
  description:
    "Meet Jigar Pandya, Founder and Lead Mentor at Infinitech. 18+ years of industry experience mentoring 7,000+ developers in Full Stack, Python, and AI.",
  path: "/meet-jigar",
  keywords: [
    "Jigar Pandya",
    "Infinitech founder",
    "IT trainer Mumbai",
    "Full Stack mentor",
    "Python and AI mentor",
  ],
  ogImage: "/images/Aboutus/founder.webp",
  ogImageAlt: "Jigar Pandya — Founder and Lead Mentor at Infinitech",
  ogType: "profile",
});

export default function MeetJigarPage() {
  return (
    <main className="bg-white">
      <JsonLd data={buildFounderPersonSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
          { name: "Meet Jigar Pandya", path: "/meet-jigar" },
        ])}
      />
      <MeetJigarHero />
      <MeetJigarExperience />
      <MeetJigarVision />
    </main>
  );
}
