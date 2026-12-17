import CareerResources from "@/components/home/CareerResources";
import HomeFaq from "@/components/home/HomeFaq";
import PlacementCellWorks from "@/components/placement/PlacementCellWorks";
import PlacementCompanies from "@/components/placement/PlacementCompanies";
import PlacementHero from "@/components/placement/PlacementHero";
import PlacementStats from "@/components/placement/PlacementStats";
import PlacementStudents from "@/components/placement/PlacementStudents";
import JsonLd from "@/components/seo/JsonLd";
import { PLACEMENT_FAQ_ITEMS } from "@/lib/faq";
import {
  SEO_CONFIG,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  canonicalUrl,
} from "@/lib/seo";
import "@/styles/placement.scss";

export const metadata = buildPageMetadata({
  title: "IT Training with Placement Support in Mumbai | Infinitech",
  description:
    "Explore Infinitech student placements across 500+ hiring partners. See how our placement cell, mock interviews, and live projects help students get hired.",
  path: "/placement",
  keywords: [
    "Infinitech placements",
    "IT job placement Mumbai",
    "student placements",
    "IT hiring partners",
    "software developer placement support",
  ],
});

const placementPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${canonicalUrl("/placement")}#webpage`,
  url: canonicalUrl("/placement"),
  name: "IT Training with Placement Support in Mumbai | Infinitech",
  description:
    "Discover how Infinitech Training Institute's placement cell connects trained students with 500+ IT hiring partners and MNCs.",
  dateModified: SEO_CONFIG.lastUpdated,
  about: {
    "@id": `${SEO_CONFIG.siteUrl}/#organization`,
  },
};

export default function PlacementPage() {
  return (
    <main className="bg-white">
      <JsonLd data={placementPageSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Placement", path: "/placement" },
        ])}
      />
      <JsonLd data={buildFaqSchema(PLACEMENT_FAQ_ITEMS)} />
      <PlacementHero />
      <PlacementStats />
      <PlacementCompanies />
      <PlacementCellWorks />
      <PlacementStudents />
      <HomeFaq items={PLACEMENT_FAQ_ITEMS} />
      <CareerResources />
    </main>
  );
}
