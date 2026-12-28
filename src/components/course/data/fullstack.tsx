import type { CoursePageContent } from "../types";
import { fullstackTraining, fullstackWhy } from "./fullstackShared";

export const fullstackCourse: CoursePageContent = {
  slug: "fullstack",
  meta: {
    title: "Full Stack Course",
    description: "Full Stack course at Infinitech Training Institute.",
    keywords: "Full Stack course, Full Stack Development, Infinitech",
  },
  hero: {
    titleBefore: "Master",
    titleAccent: "Full Stack:",
    titleAfter: "Add Headline",
    copy: "Add hero description.",
    image: "/images/Course/node/nodeBanner.webp",
    imageAlt: "Full Stack course banner",
  },
  overview: {
    subtitle: "Professional Full Stack Certification Program",
    body: "Add course overview.",
    durationStrong: "35 Hours",
    durationNote: " (Flexible weekend/weekday batches)",
    image: "/images/Course/node/node.webp",
    imageAlt: "Full Stack course overview",
    tools: [
      { label: "MongoDB", iconSrc: "/images/Aboutus/stack/database-design.svg" },
      { label: "Express", iconSrc: "/images/HomePage/stack/apis.svg" },
      { label: "React", iconSrc: "/images/HomePage/stack/react.svg" },
      { label: "Node.js", iconSrc: "/images/HomePage/stack/nodejs.svg" },
    ],
  },
  curriculum: {
    title: "Course Curriculum",
    subtitle: "Add curriculum subtitle.",
    modules: [
      { title: "Module 1", topics: ["Add topic."] },
      { title: "Module 2", topics: ["Add topic."] },
      { title: "Module 3", topics: ["Add topic."] },
      { title: "Module 4", topics: ["Add topic."] },
    ],
    highlights: [
      { title: "Highlight 1", body: "Add description.", icon: "book" },
      { title: "Highlight 2", body: "Add description.", icon: "automation" },
      { title: "Highlight 3", body: "Add description.", icon: "api" },
      { title: "Highlight 4", body: "Add description.", icon: "cert" },
    ],
    seatMeta: [
      { label: "Next Batch", value: "5th of every month", icon: "calendar" },
      { label: "Course Fee", value: "Shared on counselling · EMI available", icon: "fee" },
      { label: "Duration", value: "35 Hours", icon: "clock" },
      { label: "Schedule", value: "Weekday / Weekend", icon: "calendar" },
      { label: "Mode", value: "Online / Offline", icon: "laptop" },
    ],
  },
  training: fullstackTraining,
  enroll: {
    subtitle: "Add subtitle.",
    audiences: [
      { title: "Fresh Graduates", body: "Add description.", image: "/images/HomePage/freshGraduates.webp", icon: "backpack" },
      { title: "IT Professionals", body: "Add description.", image: "/images/HomePage/workingProfessionals.webp", icon: "briefcase" },
      { title: "Career Switchers", body: "Add description.", image: "/images/HomePage/careerSwitchers.webp", icon: "switch" },
      { title: "Aspiring Engineers", body: "Add description.", image: "/images/HomePage/practicalLearners.webp", icon: "graduation" },
    ],
  },
  why: { sectionId: "why-fullstack", ...fullstackWhy },
  footerCta: {
    titleBefore: "Ready to",
    titleAccent: "Build",
    titleAfter: "Full Stack Apps?",
    body: "Enroll in the Full Stack Masterclass Today!",
    primaryLabel: "Enroll Now",
    image: "/images/Course/node/backend.webp",
    imageAlt: "Full Stack masterclass",
  },
};