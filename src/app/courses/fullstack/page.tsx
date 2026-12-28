import CoursePage from "@/components/course/CoursePage";
import { fullstackCourse } from "@/components/course/data/fullstack";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Full Stack Course | Infinitech",
  description: fullstackCourse.meta.description,
  path: `/courses/${fullstackCourse.slug}`,
  keywords: fullstackCourse.meta.keywords,
  ogImage: fullstackCourse.hero.image,
  ogImageAlt: fullstackCourse.hero.imageAlt,
});

export default function FullstackCoursePage() {
  return <CoursePage course={fullstackCourse} />;
}