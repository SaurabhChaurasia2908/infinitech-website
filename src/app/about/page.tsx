import AboutFounder from "@/components/about/AboutFounder";
import AboutHero from "@/components/about/AboutHero";
import AboutJourney from "@/components/about/AboutJourney";
import AboutLaunchpad from "@/components/about/AboutLaunchpad";
import AboutLearning from "@/components/about/AboutLearning";
import AboutStats from "@/components/about/AboutStats";
import AboutTechSkills from "@/components/about/AboutTechSkills";
import AboutTrainers from "@/components/about/AboutTrainers";
import AboutVisionMission from "@/components/about/AboutVisionMission";
import HomeFaq from "@/components/home/HomeFaq";
import PlacementCompanies from "@/components/placement/PlacementCompanies";
import JsonLd from "@/components/seo/JsonLd";
import { ABOUT_FAQ_ITEMS } from "@/lib/faq";
import {
  SEO_CONFIG,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  canonicalUrl,
} from "@/lib/seo";
import "@/styles/about.scss";
import "@/styles/placement.scss";

export const metadata = buildPageMetadata({
  title: "About Infinitech | Practical IT Training Institute Mumbai",
  description:
    "Discover how Infinitech Training Institute transforms beginners into job-ready developers through live projects, mentorship, and built-in internships.",
  path: "/about",
  keywords: [
    "About Infinitech",
    "IT training institute Mumbai",
    "career-focused IT courses",
    "industry-ready developers",
    "Mulund IT institute",
  ],
});

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${canonicalUrl("/about")}#aboutpage`,
  url: canonicalUrl("/about"),
  name: "About Infinitech Training Institute",
  description:
    "Learn about Infinitech Training Institute, our trainers, vision, mission, and practical project-based approach to IT education in Mumbai.",
  dateModified: SEO_CONFIG.lastUpdated,
  mainEntity: {
    "@id": `${SEO_CONFIG.siteUrl}/#organization`,
  },
};

export default function AboutPage() {
  return (
    <main className="bg-white">
      <JsonLd data={aboutPageSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <JsonLd data={buildFaqSchema(ABOUT_FAQ_ITEMS)} />
      <AboutHero />
      <AboutStats />
      <AboutLaunchpad />
      <AboutJourney />
      <AboutVisionMission />
      <AboutTechSkills />
      <AboutFounder />
      <AboutTrainers />
      <PlacementCompanies />
      <AboutLearning />
      <HomeFaq items={ABOUT_FAQ_ITEMS} />
    </main>
  );
}
