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
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `About Us | ${SITE_NAME}`,
  description:
    "Learn how Infinitech Training Institute builds industry-ready developers through practical tech training, real projects, and career-focused programmes.",
  keywords:
    "About Infinitech, IT training institute, career-focused courses, industry-ready developers",
  robots: "index, follow",
  openGraph: {
    title: `About Us | ${SITE_NAME}`,
    description:
      "Building industry-ready developers through practical tech training.",
    type: "website",
    url: `${SITE_URL}/about`,
  },
  twitter: {
    card: "summary_large_image",
    title: `About Us | ${SITE_NAME}`,
    description:
      "Building industry-ready developers through practical tech training.",
  },
};

export default function AboutPage() {
  return (
    <main className="bg-white">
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

      <HomeFaq />
    </main>
  );
}
