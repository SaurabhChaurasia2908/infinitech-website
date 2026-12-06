import CoursePage from "@/components/course/CoursePage";
import { uxCourse } from "@/components/course/data/ux";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `${uxCourse.meta.title} | ${SITE_NAME}`,
  description: uxCourse.meta.description,
  keywords: uxCourse.meta.keywords,
  robots: "index, follow",
  openGraph: {
    title: `${uxCourse.meta.title} | ${SITE_NAME}`,
    description: uxCourse.meta.description,
    type: "website",
    url: `${SITE_URL}/courses/ux`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${uxCourse.meta.title} | ${SITE_NAME}`,
    description: uxCourse.meta.description,
  },
};

export default function UxCoursePage() {
  return <CoursePage course={uxCourse} />;
}
