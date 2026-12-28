import CoursePage from "@/components/course/CoursePage";
import { meanCourse } from "@/components/course/data/mean";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Full Stack MEAN Course | Infinitech",
  description: meanCourse.meta.description,
  path: `/courses/${meanCourse.slug}`,
  keywords: meanCourse.meta.keywords,
  ogImage: meanCourse.hero.image,
  ogImageAlt: meanCourse.hero.imageAlt,
});

export default function MeanCoursePage() {
  return <CoursePage course={meanCourse} />;
}