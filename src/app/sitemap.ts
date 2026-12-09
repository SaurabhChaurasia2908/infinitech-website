import type { MetadataRoute } from "next";
import { SEO_CONFIG, canonicalUrl } from "@/lib/seo";

type SitemapRoute = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const PUBLIC_ROUTES: SitemapRoute[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/courses/python", changeFrequency: "monthly", priority: 0.9 },
  { path: "/courses/react", changeFrequency: "monthly", priority: 0.9 },
  { path: "/courses/angular", changeFrequency: "monthly", priority: 0.9 },
  { path: "/courses/advjs", changeFrequency: "monthly", priority: 0.9 },
  { path: "/courses/aws", changeFrequency: "monthly", priority: 0.9 },
  { path: "/courses/node", changeFrequency: "monthly", priority: 0.9 },
  { path: "/courses/ux", changeFrequency: "monthly", priority: 0.9 },
  { path: "/placement", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/meet-jigar", changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SEO_CONFIG.lastUpdated);

  return PUBLIC_ROUTES.map((route) => ({
    url: canonicalUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
