import HiringPartners from "@/components/home/HiringPartners";
import EmpoweringFutures from "@/components/home/EmpoweringFutures";
import Programmes from "@/components/home/Programmes";
import HomeHero from "@/components/home/HomeHero";
import HomeStats from "@/components/home/HomeStats";
import CareerResources from "@/components/home/CareerResources";
import HomeFaq from "@/components/home/HomeFaq";
import InternshipCareer from "@/components/home/InternshipCareer";
import StartItGuides from "@/components/home/StartItGuides";
import Testimonials from "@/components/home/Testimonials";
import TrainingWorks from "@/components/home/TrainingWorks";
import UpcomingBatchSchedule from "@/components/home/UpcomingBatchSchedule";
import WhoIsInfinitechFor from "@/components/home/WhoIsInfinitechFor";
import WhyInfinitech from "@/components/home/WhyInfinitech";
import JsonLd from "@/components/seo/JsonLd";
import { HOME_FAQ_ITEMS } from "@/lib/faq";
import {
  buildFaqSchema,
  buildHomeCourseCatalogSchema,
  buildPageMetadata,
} from "@/lib/seo";
import "@/styles/home.scss";

export const metadata = buildPageMetadata({
  title: "Infinitech | Career-Focused IT Training Institute Mumbai",
  description:
    "Infinitech Training Institute in Mumbai offers practical IT courses in Python, React, Angular, Node.js, AWS, and UI/UX with guaranteed internships.",
  path: "/",
  keywords: [
    "Infinitech",
    "Infinitech Training Institute",
    "IT training institute Mumbai",
    "IT courses with internship",
    "Full Stack course Mumbai",
    "Python React Angular Node AWS UI UX training",
  ],
  ogImage: "/images/og-default.webp",
  ogImageAlt: "Infinitech Training Institute — Career-Focused IT Training in Mumbai",
});

export default function HomePage() {
  return (
    <main className="bg-[#FFFDFB]">
      <JsonLd data={buildHomeCourseCatalogSchema()} />
      <JsonLd data={buildFaqSchema(HOME_FAQ_ITEMS)} />
      <HomeHero />
      <HomeStats />
      <HiringPartners />
      <WhyInfinitech />
      <Programmes />
      <EmpoweringFutures />
      <TrainingWorks />
      <Testimonials />
      <WhoIsInfinitechFor />
      <InternshipCareer />
      <UpcomingBatchSchedule />
      <HomeFaq />
      <CareerResources />
      <StartItGuides />
    </main>
  );
}
