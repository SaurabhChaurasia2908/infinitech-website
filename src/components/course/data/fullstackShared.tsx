import type { CoursePageContent } from "../types";

/** Shared by the Full Stack, MERN and MEAN course pages. */
export const fullstackTraining: CoursePageContent["training"] = {
  subtitle:
    "A structured learning path from full stack fundamentals to real-world projects and job readiness.",
  steps: [
    {
      title: "Learn Full Stack Fundamentals",
      body: "Understand frontend, backend, and database basics with guided practice.",
    },
    {
      title: "Practice With Assignments",
      body: "Strengthen every concept through coding exercises, quizzes, and practical assignments.",
    },
    {
      title: "Build Industry Projects",
      body: "Develop real-world full stack applications with APIs, authentication, and databases.",
    },
    {
      title: "Prepare For Placement",
      body: "Get interview preparation, resume reviews, mock interviews, and career guidance.",
    },
  ],
};

export const fullstackWhy: Omit<CoursePageContent["why"], "sectionId"> = {
  subtitle:
    "Your success is our priority from your first line of code to your first job offer.",
  points: [
    {
      icon: "award",
      title: "Career-Centric Coaching & Certification",
      body: "Mentors review your frontend, backend, and database code, and the certificate follows a working full stack application.",
      accent: true,
    },
    {
      icon: "projects",
      title: "Industrial Sponsored Projects",
      body: "Work on real industry-sponsored projects that mirror what hiring teams expect from junior developers.",
    },
    {
      icon: "briefcase",
      title: "Expert Placement Cell",
      body: "Mock interviews cover frontend, backend, and database questions asked for full stack developer roles.",
    },
    {
      icon: "sparkles",
      title: "Confidence Building",
      body: "You demo your full stack project aloud and explain how data flows from the interface to the database.",
    },
  ],
  image: "/images/Course/node/nodeCert.webp",
  imageAlt: "Full Stack course certificate of completion",
};
