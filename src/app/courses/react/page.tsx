import CoursePage from "@/components/course/CoursePage";
import { reactCourse } from "@/components/course/data/react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "React JS Course & Certification in Mumbai | Infinitech",
  description: reactCourse.meta.description,
  path: `/courses/${reactCourse.slug}`,
  keywords: reactCourse.meta.keywords,
  ogImage: reactCourse.hero.image,
  ogImageAlt: reactCourse.hero.imageAlt,
});

export default function ReactCoursePage() {
  return <CoursePage course={reactCourse} />;
}
