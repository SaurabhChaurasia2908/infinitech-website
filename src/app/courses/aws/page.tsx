import CoursePage from "@/components/course/CoursePage";
import { awsCourse } from "@/components/course/data/aws";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "AWS Cloud Computing Course & Certification | Infinitech",
  description: awsCourse.meta.description,
  path: `/courses/${awsCourse.slug}`,
  keywords: awsCourse.meta.keywords,
  ogImage: awsCourse.hero.image,
  ogImageAlt: awsCourse.hero.imageAlt,
});

export default function AwsCoursePage() {
  return <CoursePage course={awsCourse} />;
}
