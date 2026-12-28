import CoursePage from "@/components/course/CoursePage";
import { mernCourse } from "@/components/course/data/mern";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Full Stack MERN Course | Infinitech",
  description: mernCourse.meta.description,
  path: `/courses/${mernCourse.slug}`,
  keywords: mernCourse.meta.keywords,
  ogImage: mernCourse.hero.image,
  ogImageAlt: mernCourse.hero.imageAlt,
});

export default function MernCoursePage() {
  return <CoursePage course={mernCourse} />;
}