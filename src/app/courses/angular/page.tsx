import CoursePage from "@/components/course/CoursePage";
import { angularCourse } from "@/components/course/data/angular";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Angular & TypeScript Course in Mumbai | Infinitech",
  description: angularCourse.meta.description,
  path: `/courses/${angularCourse.slug}`,
  keywords: angularCourse.meta.keywords,
  ogImage: angularCourse.hero.image,
  ogImageAlt: angularCourse.hero.imageAlt,
});

export default function AngularCoursePage() {
  return <CoursePage course={angularCourse} />;
}
