import HomeFaq from "@/components/home/HomeFaq";
import PlacementStats from "@/components/placement/PlacementStats";
import JsonLd from "@/components/seo/JsonLd";
import { HOME_FAQ_ITEMS } from "@/lib/faq";
import {
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
} from "@/lib/seo";
import CourseCurriculum from "./CourseCurriculum";
import CourseFooterCta from "./CourseFooterCta";
import CourseHero from "./CourseHero";
import CourseOverview from "./CourseOverview";
import CourseTrainingWorks from "./CourseTrainingWorks";
import CourseWhyChoose from "./CourseWhyChoose";
import type { CoursePageContent } from "./types";

export default function CoursePage({ course }: { course: CoursePageContent }) {
  return (
    <main className="bg-white">
      <JsonLd data={buildCourseSchema(course)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: course.meta.title, path: `/courses/${course.slug}` },
        ])}
      />
      <JsonLd data={buildFaqSchema(HOME_FAQ_ITEMS)} />
      <CourseHero hero={course.hero} />
      <PlacementStats />
      <CourseOverview overview={course.overview} />
      <CourseCurriculum curriculum={course.curriculum} />
      <CourseTrainingWorks training={course.training} />
      <CourseWhyChoose why={course.why} />
      <HomeFaq />
      <CourseFooterCta footerCta={course.footerCta} />
    </main>
  );
}
