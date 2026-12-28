import type { CoursePageContent } from "../types";
import { fullstackTraining, fullstackWhy } from "./fullstackShared";

export const mernCourse: CoursePageContent = {
  slug: "mern",
  meta: {
    title: "Full Stack MERN Course",
    description: "Full Stack MERN course at Infinitech Training Institute.",
    keywords: "MERN course, Full Stack MERN, Infinitech",
  },
  hero: {
    titleBefore: "Master",
    titleAccent: "Full Stack MERN:",
    titleAfter: "Add Headline",
    copy: "Add hero description.",
    image: "/images/Course/react/reactBanner.webp",
    imageAlt: "Full Stack MERN course banner",
  },
  overview: {
    subtitle: "Professional Full Stack MERN Certification Program",
    body: "Add course overview.",
    durationStrong: "35 Hours",
    durationNote: " (Flexible weekend/weekday batches)",
    image: "/images/Course/react/react.webp",
    imageAlt: "Full Stack MERN course overview",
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
  why: { sectionId: "why-mern", ...fullstackWhy },
  footerCta: {
    titleBefore: "Ready to",
    titleAccent: "Build",
    titleAfter: "Full Stack Apps?",
    body: "Enroll in the Full Stack MERN Masterclass Today!",
    primaryLabel: "Enroll Now",
    image: "/images/Course/react/reactJs.webp",
    imageAlt: "Full Stack MERN masterclass",
  },
};