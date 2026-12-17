import HomeFaq from "@/components/home/HomeFaq";
import PlacementStats from "@/components/placement/PlacementStats";
import JsonLd from "@/components/seo/JsonLd";
import { COURSE_FAQ_ITEMS } from "@/lib/faq";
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
import "@/styles/course.scss";
import "@/styles/placement.scss";

export default function CoursePage({ course }: { course: CoursePageContent }) {
  const faqs = COURSE_FAQ_ITEMS[course.slug] ?? [];

  return (
    <main className="bg-white">
      <JsonLd data={buildCourseSchema(course)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: course.meta.title, path: `/courses/${course.slug}` },
        ])}
      />
      <JsonLd data={buildFaqSchema(faqs)} />
      <CourseHero hero={course.hero} />
      <PlacementStats />
      <CourseOverview overview={course.overview} />
      <CourseCurriculum
        curriculum={course.curriculum}
        courseName={course.meta.title}
      />
      <CourseTrainingWorks training={course.training} />
      <CourseWhyChoose why={course.why} />
      <HomeFaq items={faqs} />
      <CourseFooterCta footerCta={course.footerCta} />
    </main>
  );
}
