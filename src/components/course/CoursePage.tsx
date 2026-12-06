import HomeFaq from "@/components/home/HomeFaq";
import PlacementStats from "@/components/placement/PlacementStats";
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
