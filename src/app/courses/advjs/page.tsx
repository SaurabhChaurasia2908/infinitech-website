import CoursePage from "@/components/course/CoursePage";
import { advjsCourse } from "@/components/course/data/advjs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Advanced JavaScript (ES6+) Course Mumbai | Infinitech",
  description: advjsCourse.meta.description,
  path: `/courses/${advjsCourse.slug}`,
  keywords: advjsCourse.meta.keywords,
  ogImage: advjsCourse.hero.image,
  ogImageAlt: advjsCourse.hero.imageAlt,
});

export default function AdvJsCoursePage() {
  return <CoursePage course={advjsCourse} />;
}
