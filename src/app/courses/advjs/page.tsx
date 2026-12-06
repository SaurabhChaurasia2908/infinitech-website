import CoursePage from "@/components/course/CoursePage";
import { advjsCourse } from "@/components/course/data/advjs";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

export const metadata = {
  title: `${advjsCourse.meta.title} | ${SITE_NAME}`,
  description: advjsCourse.meta.description,
  keywords: advjsCourse.meta.keywords,
  robots: "index, follow",
  openGraph: {
    title: `${advjsCourse.meta.title} | ${SITE_NAME}`,
    description: advjsCourse.meta.description,
    type: "website",
    url: `${SITE_URL}/courses/advjs`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${advjsCourse.meta.title} | ${SITE_NAME}`,
    description: advjsCourse.meta.description,
  },
};

export default function AdvJsCoursePage() {
  return <CoursePage course={advjsCourse} />;
}
