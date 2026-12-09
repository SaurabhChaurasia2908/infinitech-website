import CoursePage from "@/components/course/CoursePage";
import { nodeCourse } from "@/components/course/data/node";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Node.js & Express Backend Course Mumbai | Infinitech",
  description: nodeCourse.meta.description,
  path: `/courses/${nodeCourse.slug}`,
  keywords: nodeCourse.meta.keywords,
  ogImage: nodeCourse.hero.image,
  ogImageAlt: nodeCourse.hero.imageAlt,
});

export default function NodeCoursePage() {
  return <CoursePage course={nodeCourse} />;
}
