import CoursePage from "@/components/course/CoursePage";
import { pythonCourse } from "@/components/course/data/python";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Python Programming Course & Certification | Infinitech",
  description: pythonCourse.meta.description,
  path: `/courses/${pythonCourse.slug}`,
  keywords: pythonCourse.meta.keywords,
  ogImage: pythonCourse.hero.image,
  ogImageAlt: pythonCourse.hero.imageAlt,
});

export default function PythonCoursePage() {
  return <CoursePage course={pythonCourse} />;
}
