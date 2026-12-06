import ContactForm from "@/components/FunctionalComponents/ContactUs/ContactForm";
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
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: "Infinitech | Career-Focused IT Training Institute",
  description:
    "Infinitech Training Institute helps students graduate with real projects, a portfolio, and the skills companies actually hire for.",
  keywords: "Infinitech, IT training, internship, career-focused courses",
  robots: "index, follow",
  openGraph: {
    title: "Infinitech | Career-Focused IT Training Institute",
    description:
      "Learn deep. Get hired. Real projects, a portfolio, and skills companies actually hire for.",
    type: "website",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Career-Focused IT Training Institute`,
    description:
      "Learn deep. Get hired. Real projects, a portfolio, and skills companies actually hire for.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5A018",
};

export default function HomePage() {
  return (
    <main className="bg-[#FFFDFB]">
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
