import CoursePage from "@/components/course/CoursePage";
import { awsCourse } from "@/components/course/data/aws";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `${awsCourse.meta.title} | ${SITE_NAME}`,
  description: awsCourse.meta.description,
  keywords: awsCourse.meta.keywords,
  robots: "index, follow",
  openGraph: {
    title: `${awsCourse.meta.title} | ${SITE_NAME}`,
    description: awsCourse.meta.description,
    type: "website",
    url: `${SITE_URL}/courses/aws`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${awsCourse.meta.title} | ${SITE_NAME}`,
    description: awsCourse.meta.description,
  },
};

export default function AwsCoursePage() {
  return <CoursePage course={awsCourse} />;
}
