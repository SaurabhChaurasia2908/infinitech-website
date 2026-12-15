import type { PlacedStudentItem } from "@/components/placement/placedStudentsData";

export type CourseModule = {
  title: string;
  topics: string[];
};

export type CourseHighlight = {
  title: string;
  body: string;
  icon: "book" | "automation" | "api" | "cert";
};

export type CourseSeatMeta = {
  label: string;
  value: string;
  icon: "calendar" | "clock" | "laptop" | "fee";
};

export type CourseAudienceIcon =
  | "backpack"
  | "briefcase"
  | "switch"
  | "graduation";

export type CourseWhyIcon =
  | "award"
  | "projects"
  | "briefcase"
  | "sparkles";

export type CourseAudience = {
  title: string;
  body: string;
  image: string;
  icon: CourseAudienceIcon;
};

export type CourseWhyPoint = {
  title: string;
  body: string;
  icon: CourseWhyIcon;
  accent?: boolean;
};

export type CourseTrainingStep = {
  title: string;
  body: string;
};

export type CourseTool = {
  label: string;
  iconSrc: string;
};

export type CoursePageContent = {
  slug: string;
  meta: {
    title: string;
    description: string;
    keywords: string;
  };
  hero: {
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    copy: string;
    image: string;
    imageAlt: string;
  };
  overview: {
    subtitle: string;
    body: string;
    durationStrong: string;
    durationNote: string;
    image: string;
    imageAlt: string;
    tools: CourseTool[];
  };
  curriculum: {
    title: string;
    subtitle: string;
    modules: CourseModule[];
    highlights: CourseHighlight[];
    seatMeta: CourseSeatMeta[];
    placedStudents?: PlacedStudentItem[];
  };
  training: {
    subtitle: string;
    steps: CourseTrainingStep[];
  };
  enroll: {
    subtitle: string;
    audiences: CourseAudience[];
  };
  why: {
    sectionId: string;
    subtitle: string;
    points: CourseWhyPoint[];
    image: string;
    imageAlt: string;
  };
  footerCta: {
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    body: string;
    primaryLabel: string;
    image: string;
    imageAlt: string;
  };
};
