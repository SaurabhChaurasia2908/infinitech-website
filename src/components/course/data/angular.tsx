import type { CoursePageContent } from "../types";

export const angularCourse: CoursePageContent = {
  slug: "angular",
  meta: {
    title: "Angular Course",
    description:
      "Master Angular with Infinitech Training Institute. Learn TypeScript, components, routing, forms, and real-world SPA development for modern frontend careers.",
    keywords:
      "Angular course, Angular training Mumbai, TypeScript, frontend development, Infinitech Angular",
  },
  hero: {
    titleBefore: "Master",
    titleAccent: "Angular:",
    titleAfter: "Build Scalable SPAs with TypeScript",
    copy: "Learn component architecture, TypeScript, routing, reactive forms, and RxJS with our Angular Training Course at Infinitech Training Institute. Built for beginners and professionals who want enterprise-ready frontend skills.",
    image: "/images/Course/angular/angularBanner.webp",
    imageAlt: "Angular course banner with TypeScript and SPA visuals",
  },
  overview: {
    subtitle: "Professional Angular Certification Program",
    body: "Master Angular from fundamentals to production-ready single-page apps. Build reusable components, manage state with services and RxJS, work with forms and APIs, and ship polished enterprise UI with mentor guidance.",
    durationStrong: "40-45 Hours",
    durationNote: " (Flexible weekend/weekday batches)",
    image: "/images/Course/angular/angularFooter.webp",
    imageAlt: "Angular development workspace and component architecture",
    tools: [
      { label: "Angular", iconSrc: "/images/HomePage/stack/javascript.svg" },
      { label: "TypeScript", iconSrc: "/images/HomePage/stack/javascript.svg" },
      { label: "HTML", iconSrc: "/images/HomePage/stack/html.svg" },
      { label: "CSS", iconSrc: "/images/HomePage/stack/css.svg" },
      { label: "RxJS", iconSrc: "/images/HomePage/stack/apis.svg" },
      { label: "Node.js", iconSrc: "/images/HomePage/stack/nodejs.svg" },
    ],
  },
  curriculum: {
    title: "Course Curriculum",
    subtitle: "Build Strong Angular Skills Through Hands-on SPA Projects",
    modules: [
      {
        title: "Angular Setup & TypeScript Basics",
        topics: [
          "Angular CLI and project structure.",
          "TypeScript essentials for Angular.",
          "Modules, components and templates.",
          "Debugging with Angular DevTools.",
        ],
      },
      {
        title: "Components, Directives & Pipes",
        topics: [
          "Component communication patterns.",
          "Built-in and custom directives.",
          "Pipes for data transformation.",
          "Template-driven UI patterns.",
        ],
      },
      {
        title: "Services & Dependency Injection",
        topics: [
          "Creating and injecting services.",
          "Singleton vs providedIn patterns.",
          "Sharing state across components.",
          "HTTP client fundamentals.",
        ],
      },
      {
        title: "Routing & Navigation",
        topics: [
          "Angular Router setup.",
          "Lazy loading and feature modules.",
          "Guards, resolvers and redirects.",
          "Route params and nested routes.",
        ],
      },
      {
        title: "Forms & Validation",
        topics: [
          "Template-driven forms.",
          "Reactive forms and FormBuilder.",
          "Custom validators.",
          "Dynamic form controls.",
        ],
      },
      {
        title: "RxJS & Async Patterns",
        topics: [
          "Observables and operators.",
          "Handling streams in components.",
          "Error handling and retry patterns.",
          "Avoiding memory leaks.",
        ],
      },
      {
        title: "API Integration & State",
        topics: [
          "REST API integration with HttpClient.",
          "Loading and error UI states.",
          "CRUD workflows in Angular apps.",
          "State management approaches.",
        ],
      },
      {
        title: "Projects & Deployment",
        topics: [
          "Build portfolio-ready Angular projects.",
          "Code organization best practices.",
          "Build and deploy production apps.",
          "Interview prep for Angular roles.",
        ],
      },
    ],
    highlights: [
      {
        title: "Angular Fundamentals",
        body: "Learn components, TypeScript, DI, and templates with practical examples.",
        icon: "book",
      },
      {
        title: "Real SPA Projects",
        body: "Build dashboards, forms, and multi-page Angular applications.",
        icon: "automation",
      },
      {
        title: "RxJS & APIs",
        body: "Integrate APIs and manage async data with RxJS patterns.",
        icon: "api",
      },
      {
        title: "Industry Certification",
        body: "Complete projects and receive a professional Angular certificate.",
        icon: "cert",
      },
    ],
    seatMeta: [
      { label: "Next Batch", value: "15th January 2027", icon: "calendar" },
      { label: "Course Fee", value: "Shared on counselling · EMI available", icon: "fee" },
      { label: "Duration", value: "40-45 Hours", icon: "clock" },
      { label: "Schedule", value: "Weekday / Weekend", icon: "calendar" },
      { label: "Mode", value: "Online / Offline", icon: "laptop" },
    ],
  },
  training: {
    subtitle:
      "A structured learning path from Angular basics to production SPA projects and job readiness.",
    steps: [
      {
        title: "Learn Angular Fundamentals",
        body: "Understand TypeScript, components, services, and routing with guided practice.",
      },
      {
        title: "Practice With Assignments",
        body: "Strengthen skills through SPA exercises, form builds, and code reviews.",
      },
      {
        title: "Build Industry Projects",
        body: "Create real Angular projects with routing, APIs, and polished UI.",
      },
      {
        title: "Prepare For Placement",
        body: "Get interview preparation, resume reviews, mock interviews, and career guidance.",
      },
    ],
  },
  enroll: {
    subtitle:
      "Join learners building enterprise Angular skills for today's frontend job market.",
    audiences: [
      {
        title: "Fresh Graduates",
        body: "Start your frontend career with Angular skills and internship support.",
        image: "/images/HomePage/freshGraduates.webp",
        icon: "backpack",
      },
      {
        title: "IT Professionals",
        body: "Developers upgrading to modern Angular and TypeScript apps.",
        image: "/images/HomePage/workingProfessionals.webp",
        icon: "briefcase",
      },
      {
        title: "Career Switchers",
        body: "Transition into frontend roles with a structured Angular path.",
        image: "/images/HomePage/careerSwitchers.webp",
        icon: "switch",
      },
      {
        title: "Aspiring Engineers",
        body: "Students building portfolio SPAs and enterprise UI experience.",
        image: "/images/HomePage/practicalLearners.webp",
        icon: "graduation",
      },
    ],
  },
  why: {
    sectionId: "why-angular",
    subtitle:
      "Your success is our priority from your first component to your first Angular role.",
    points: [
      {
        icon: "award",
        title: "Career-Centric Coaching & Certification",
        body: "Angular mentors review your TypeScript modules, reactive forms, and RxJS streams before the certificate is issued.",
        accent: true,
      },
      {
        icon: "projects",
        title: "Industrial Sponsored Projects",
        body: "Work on real SPA projects that mirror what hiring teams expect from Angular developers.",
      },
      {
        icon: "briefcase",
        title: "Expert Placement Cell",
        body: "Placement practice is an Angular screen: a service, a route guard, and a form error you have to explain.",
      },
      {
        icon: "sparkles",
        title: "Confidence Building",
        body: "You walk through dependency injection and a failing HTTP call, which is how Angular interviews usually start.",
      },
    ],
    image: "/images/Course/angular/angular.webp",
    imageAlt: "Angular course learning and project visuals",
  },
  footerCta: {
    titleBefore: "Ready to",
    titleAccent: "Build",
    titleAfter: "Your Future?",
    body: "Enroll in the Angular Masterclass Today!",
    primaryLabel: "Enroll Now",
    image: "/images/Course/angular/angular7.webp",
    imageAlt: "Angular masterclass — scalable SPA development visuals",
  },
};
