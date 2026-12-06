import CoursePage from "@/components/course/CoursePage";
import { reactCourse } from "@/components/course/data/react";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `${reactCourse.meta.title} | ${SITE_NAME}`,
  description: reactCourse.meta.description,
  keywords: reactCourse.meta.keywords,
  robots: "index, follow",
  openGraph: {
    title: `${reactCourse.meta.title} | ${SITE_NAME}`,
    description: reactCourse.meta.description,
    type: "website",
    url: `${SITE_URL}/courses/react`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${reactCourse.meta.title} | ${SITE_NAME}`,
    description: reactCourse.meta.description,
  },
};

export default function ReactCoursePage() {
  return <CoursePage course={reactCourse} />;
}
