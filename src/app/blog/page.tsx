import BlogArticles from "@/components/blog/BlogArticles";
import BlogHero from "@/components/blog/BlogHero";
import HomeFaq from "@/components/home/HomeFaq";
import JsonLd from "@/components/seo/JsonLd";
import { BLOG_FAQ_ITEMS } from "@/lib/faq";
import {
  buildBlogSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";
import "@/styles/blog.scss";

export const metadata = buildPageMetadata({
  title: "IT Career Guides and Coding Roadmaps | Infinitech",
  description:
    "Read practical coding tutorials, frontend and backend roadmaps, and IT career guides from Infinitech mentors to land your first software developer job.",
  path: "/blog",
  noIndex: true,
  keywords: [
    "Infinitech blogs",
    "IT career roadmaps",
    "web development tutorials",
    "full stack developer guide",
    "programming languages 2026",
  ],
});

export default function BlogPage() {
  return (
    <main className="bg-white">
      <JsonLd data={buildBlogSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <JsonLd data={buildFaqSchema(BLOG_FAQ_ITEMS)} />
      <BlogHero />
      <BlogArticles />
      <HomeFaq items={BLOG_FAQ_ITEMS} />
    </main>
  );
}
