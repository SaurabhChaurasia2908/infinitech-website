import CoursePage from "@/components/course/CoursePage";
import { pythonCourse } from "@/components/course/data/python";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `${pythonCourse.meta.title} | ${SITE_NAME}`,
  description: pythonCourse.meta.description,
  keywords: pythonCourse.meta.keywords,
  robots: "index, follow",
  openGraph: {
    title: `${pythonCourse.meta.title} | ${SITE_NAME}`,
    description: pythonCourse.meta.description,
    type: "website",
    url: `${SITE_URL}/courses/python`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${pythonCourse.meta.title} | ${SITE_NAME}`,
    description: pythonCourse.meta.description,
  },
};

export default function PythonCoursePage() {
  return <CoursePage course={pythonCourse} />;
}
