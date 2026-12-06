import CoursePage from "@/components/course/CoursePage";
import { angularCourse } from "@/components/course/data/angular";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `${angularCourse.meta.title} | ${SITE_NAME}`,
  description: angularCourse.meta.description,
  keywords: angularCourse.meta.keywords,
  robots: "index, follow",
  openGraph: {
    title: `${angularCourse.meta.title} | ${SITE_NAME}`,
    description: angularCourse.meta.description,
    type: "website",
    url: `${SITE_URL}/courses/angular`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${angularCourse.meta.title} | ${SITE_NAME}`,
    description: angularCourse.meta.description,
  },
};

export default function AngularCoursePage() {
  return <CoursePage course={angularCourse} />;
}
