import type { MetadataRoute } from "next";
import { ALLOWED_ROUTES } from "@/components/Utils/constants";
import { BLOG_POSTS } from "@/data/blogPosts";
import { SEO_CONFIG, canonicalUrl } from "@/lib/seo";

type ChangeFrequency = MetadataRoute.Sitemap[number]["changeFrequency"];

const EXCLUDED_ROUTES = new Set(["/thankyou", "/404"]);

const ROUTE_META: Record<string, { changeFrequency: ChangeFrequency; priority: number }> = {
  "/": { changeFrequency: "weekly", priority: 1.0 },
  "/courses/python": { changeFrequency: "monthly", priority: 0.9 },
  "/courses/react": { changeFrequency: "monthly", priority: 0.9 },
  "/courses/angular": { changeFrequency: "monthly", priority: 0.9 },
  "/courses/advjs": { changeFrequency: "monthly", priority: 0.9 },
  "/courses/aws": { changeFrequency: "monthly", priority: 0.9 },
  "/courses/node": { changeFrequency: "monthly", priority: 0.9 },
  "/courses/ux": { changeFrequency: "monthly", priority: 0.9 },
  "/placement": { changeFrequency: "weekly", priority: 0.9 },
  "/about": { changeFrequency: "monthly", priority: 0.8 },
  "/blog": { changeFrequency: "weekly", priority: 0.8 },
  "/contact": { changeFrequency: "monthly", priority: 0.8 },
  "/meet-jigar": { changeFrequency: "monthly", priority: 0.7 },
  "/privacy": { changeFrequency: "yearly", priority: 0.3 },
  "/terms": { changeFrequency: "yearly", priority: 0.3 },
};

const PUBLIC_ROUTES = [
  ...ALLOWED_ROUTES.filter((path) => !EXCLUDED_ROUTES.has(path)).map((path) => ({
    path,
    changeFrequency: ROUTE_META[path]?.changeFrequency ?? "monthly",
    priority: ROUTE_META[path]?.priority ?? 0.7,
  })),
  ...BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  })),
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
