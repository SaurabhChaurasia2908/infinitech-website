import CareerResources from "@/components/home/CareerResources";
import HomeFaq from "@/components/home/HomeFaq";
import PlacementCellWorks from "@/components/placement/PlacementCellWorks";
import PlacementCompanies from "@/components/placement/PlacementCompanies";
import PlacementHero from "@/components/placement/PlacementHero";
import PlacementStats from "@/components/placement/PlacementStats";
import PlacementStudents from "@/components/placement/PlacementStudents";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `Placement Success | ${SITE_NAME}`,
  description:
    "See how Infinitech students get placed in top IT firms — practical training, interview coaching, and hiring-partner connections.",
  keywords:
    "Infinitech placements, IT job placement Mumbai, student placements, hiring partners",
  robots: "index, follow",
  openGraph: {
    title: `Placement Success | ${SITE_NAME}`,
    description:
      "From classroom to career — placement support that connects students with leading IT firms and MNCs.",
    type: "website",
    url: `${SITE_URL}/placement`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Placement Success | ${SITE_NAME}`,
    description:
      "From classroom to career — placement support that connects students with leading IT firms and MNCs.",
  },
};

export default function PlacementPage() {
  return (
    <main className="bg-white">
      <PlacementHero />
      <PlacementStats />
      <PlacementCompanies />
      <PlacementCellWorks />
      <PlacementStudents />
      <HomeFaq />
      <CareerResources />
    </main>
  );
}
