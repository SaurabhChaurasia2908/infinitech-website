import CoursePage from "@/components/course/CoursePage";
import { nodeCourse } from "@/components/course/data/node";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `${nodeCourse.meta.title} | ${SITE_NAME}`,
  description: nodeCourse.meta.description,
  keywords: nodeCourse.meta.keywords,
  robots: "index, follow",
  openGraph: {
    title: `${nodeCourse.meta.title} | ${SITE_NAME}`,
    description: nodeCourse.meta.description,
    type: "website",
    url: `${SITE_URL}/courses/node`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${nodeCourse.meta.title} | ${SITE_NAME}`,
    description: nodeCourse.meta.description,
  },
};

export default function NodeCoursePage() {
  return <CoursePage course={nodeCourse} />;
}
