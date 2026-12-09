import CoursePage from "@/components/course/CoursePage";
import { uxCourse } from "@/components/course/data/ux";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "UI/UX Design & Figma Course in Mumbai | Infinitech",
  description: uxCourse.meta.description,
  path: `/courses/${uxCourse.slug}`,
  keywords: uxCourse.meta.keywords,
  ogImage: uxCourse.hero.image,
  ogImageAlt: uxCourse.hero.imageAlt,
});

export default function UxCoursePage() {
  return <CoursePage course={uxCourse} />;
}
