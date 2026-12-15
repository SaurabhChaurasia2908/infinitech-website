import type { CoursePageContent } from "../types";

export const reactCourse: CoursePageContent = {
  slug: "react",
  meta: {
    title: "React JS Course",
    description:
      "Master React JS with Infinitech Training Institute. Learn components, hooks, routing, and real-world project building for modern frontend careers.",
    keywords:
      "React course, React JS training Mumbai, frontend development, Infinitech React",
  },
  hero: {
    titleBefore: "Master",
    titleAccent: "React JS:",
    titleAfter: "Build Modern UI Apps from Scratch",
    copy: "Learn component-driven development, hooks, routing, and state management with our React Training Course at Infinitech Training Institute. Built for beginners and working professionals who want job-ready frontend skills.",
    image: "/images/Course/react/reactBanner.webp",
    imageAlt: "React JS course banner with frontend development visuals",
  },
  overview: {
    subtitle: "Professional React JS Certification Program",
    body: "Master React from fundamentals to production-ready apps. Build reusable components, manage state, work with APIs, and ship polished UI projects with mentor guidance and industry-focused practice.",
    durationStrong: "40-45 Hours",
    durationNote: " (Flexible weekend/weekday batches)",
    image: "/images/Course/react/react.webp",
    imageAlt: "React development workspace and UI components",
    tools: [
      { label: "React", iconSrc: "/images/HomePage/stack/react.svg" },
      {
        label: "JavaScript",
        iconSrc: "/images/HomePage/stack/javascript.svg",
      },
      { label: "HTML", iconSrc: "/images/HomePage/stack/html.svg" },
      { label: "CSS", iconSrc: "/images/HomePage/stack/css.svg" },
      { label: "Node.js", iconSrc: "/images/HomePage/stack/nodejs.svg" },
      { label: "APIs", iconSrc: "/images/HomePage/stack/apis.svg" },
    ],
  },
  curriculum: {
    title: "Course Curriculum",
    subtitle: "Build Strong React Skills Through Hands-on Frontend Projects",
    modules: [
      {
        title: "React Setup & Fundamentals",
        topics: [
          "Create React apps and understand project structure.",
          "JSX syntax and rendering elements.",
          "Components, props and composition.",
          "Dev tools and debugging basics.",
        ],
      },
      {
        title: "State, Events & Forms",
        topics: [
          "useState for interactive UI.",
          "Handling events and controlled inputs.",
          "Form validation patterns.",
          "Lifting state and data flow.",
        ],
      },
      {
        title: "Hooks & Side Effects",
        topics: [
          "useEffect lifecycle patterns.",
          "Custom hooks for reusable logic.",
          "useRef, useMemo and useCallback basics.",
          "Avoiding common hook pitfalls.",
        ],
      },
      {
        title: "Routing & Navigation",
        topics: [
          "React Router setup.",
          "Nested routes and layouts.",
          "Protected routes and redirects.",
          "URL params and query handling.",
        ],
      },
      {
        title: "API Integration",
        topics: [
          "Fetch data from REST APIs.",
          "Loading and error UI states.",
          "CRUD operations in React apps.",
          "Working with JSON responses.",
        ],
      },
      {
        title: "State Management",
        topics: [
          "Context API for shared state.",
          "Reducer patterns for complex UI.",
          "Intro to Redux toolkit concepts.",
          "Choosing the right state approach.",
        ],
      },
      {
        title: "UI Architecture & Styling",
        topics: [
          "Component libraries and design systems.",
          "Responsive layouts with CSS.",
          "Reusable UI patterns.",
          "Accessibility basics for React apps.",
        ],
      },
      {
        title: "Projects & Deployment",
        topics: [
          "Build portfolio-ready React projects.",
          "Code organization and folder structure.",
          "Build and deploy production apps.",
          "Interview prep for React roles.",
        ],
      },
    ],
    highlights: [
      {
        title: "React Fundamentals",
        body: "Learn components, JSX, props, state and hooks with practical examples.",
        icon: "book",
      },
      {
        title: "Real UI Projects",
        body: "Build interactive dashboards, forms and multi-page React apps.",
        icon: "automation",
      },
      {
        title: "APIs & Routing",
        body: "Integrate APIs and create navigable apps with React Router.",
        icon: "api",
      },
      {
        title: "Industry Certification",
        body: "Complete projects and receive a professional React certificate.",
        icon: "cert",
      },
    ],
    seatMeta: [
      { label: "Next Batch", value: "11th January 2027", icon: "calendar" },
      { label: "Course Fee", value: "Shared on counselling · EMI available", icon: "fee" },
      { label: "Duration", value: "40-45 Hours", icon: "clock" },
      { label: "Schedule", value: "Weekday / Weekend", icon: "calendar" },
      { label: "Mode", value: "Online / Offline", icon: "laptop" },
    ],
  },
  training: {
    subtitle:
      "A structured learning path from React basics to production UI projects and job readiness.",
    steps: [
      {
        title: "Learn React Fundamentals",
        body: "Understand components, JSX, props, state, and hooks with guided practice.",
      },
      {
        title: "Practice With Assignments",
        body: "Strengthen skills through UI exercises, mini-apps, and code reviews.",
      },
      {
        title: "Build Industry Projects",
        body: "Create real frontend projects with routing, APIs, and polished UI.",
      },
      {
        title: "Prepare For Placement",
        body: "Get interview preparation, resume reviews, mock interviews, and career guidance.",
      },
    ],
  },
  enroll: {
    subtitle:
      "Join learners building modern React skills for today's frontend job market.",
    audiences: [
      {
        title: "Fresh Graduates",
        body: "Start your frontend career with React skills and internship support.",
        image: "/images/HomePage/freshGraduates.webp",
        icon: "backpack",
      },
      {
        title: "IT Professionals",
        body: "Developers upgrading to modern React and component-driven UI.",
        image: "/images/HomePage/workingProfessionals.webp",
        icon: "briefcase",
      },
      {
        title: "Career Switchers",
        body: "Transition into frontend roles with a structured React path.",
        image: "/images/HomePage/careerSwitchers.webp",
        icon: "switch",
      },
      {
        title: "Aspiring Engineers",
        body: "Students building portfolio apps and UI project experience.",
        image: "/images/HomePage/practicalLearners.webp",
        icon: "graduation",
      },
    ],
  },
  why: {
    sectionId: "why-react",
    subtitle:
      "Your success is our priority from your first component to your first frontend role.",
    points: [
      {
        icon: "award",
        title: "Career-Centric Coaching & Certification",
        body: "React mentors review components, hooks, and loading states, then issue the certificate against the interface you actually shipped.",
        accent: true,
      },
      {
        icon: "projects",
        title: "Industrial Sponsored Projects",
        body: "Work on real UI projects that mirror what hiring teams expect from React developers.",
      },
      {
        icon: "briefcase",
        title: "Expert Placement Cell",
        body: "Placement mocks ask you to change a React screen live: a prop, a route, or an API error state.",
      },
      {
        icon: "sparkles",
        title: "Confidence Building",
        body: "You present the component tree and explain why state lives where it does, which is the usual React interview.",
      },
    ],
    image: "/images/Course/react/reactCert.webp",
    imageAlt: "React course certificate of completion",
  },
  footerCta: {
    titleBefore: "Ready to",
    titleAccent: "Build",
    titleAfter: "Your Future?",
    body: "Enroll in the React Masterclass Today!",
    primaryLabel: "Enroll Now",
    image: "/images/Course/react/reactJs.webp",
    imageAlt: "React masterclass — modern frontend development visuals",
  },
};
