import BlogArticles from "@/components/blog/BlogArticles";
import BlogHero from "@/components/blog/BlogHero";
import HomeFaq from "@/components/home/HomeFaq";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `Our Blogs | ${SITE_NAME}`,
  description:
    "In-depth tutorials, roadmaps, tips and industry insights to help you become a better web developer.",
  keywords:
    "Infinitech blogs, IT tutorials, web development guides, career roadmaps",
  robots: "index, follow",
  openGraph: {
    title: `Our Blogs | ${SITE_NAME}`,
    description:
      "Tutorials, roadmaps, tips and industry insights for aspiring web developers.",
    type: "website",
    url: `${SITE_URL}/blog`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Our Blogs | ${SITE_NAME}`,
    description:
      "Tutorials, roadmaps, tips and industry insights for aspiring web developers.",
  },
};

export default function BlogPage() {
  return (
    <main className="bg-white">
      <BlogHero />
      <BlogArticles />
      <HomeFaq />
    </main>
  );
}
