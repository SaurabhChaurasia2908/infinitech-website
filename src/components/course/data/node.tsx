import type { CoursePageContent } from "../types";

export const nodeCourse: CoursePageContent = {
  slug: "node",
  meta: {
    title: "Node.js Course",
    description:
      "Master Node.js with Infinitech Training Institute. Learn Express, APIs, authentication, databases, and backend project building for modern server-side careers.",
    keywords:
      "Node.js course, Node training Mumbai, Express.js, backend development, Infinitech Node",
  },
  hero: {
    titleBefore: "Master",
    titleAccent: "Node.js:",
    titleAfter: "Build Fast Backend APIs from Scratch",
    copy: "Learn server-side JavaScript, Express, REST APIs, authentication, and databases with our Node.js Training Course at Infinitech Training Institute. Built for beginners and professionals targeting backend roles.",
    image: "/images/Course/node/nodeBanner.webp",
    imageAlt: "Node.js course banner with backend API visuals",
  },
  overview: {
    subtitle: "Professional Node.js Certification Program",
    body: "Master Node.js from fundamentals to production-ready APIs. Build Express servers, integrate databases, secure endpoints, and ship backend projects with mentor guidance and industry-focused practice.",
    durationStrong: "40-45 Hours",
    durationNote: " (Flexible weekend/weekday batches)",
    image: "/images/Course/node/node.webp",
    imageAlt: "Node.js backend development workspace and API tools",
    tools: [
      { label: "Node.js", iconSrc: "/images/HomePage/stack/nodejs.svg" },
      { label: "Express", iconSrc: "/images/HomePage/stack/apis.svg" },
      {
        label: "JavaScript",
        iconSrc: "/images/HomePage/stack/javascript.svg",
      },
      {
        label: "MongoDB",
        iconSrc: "/images/Aboutus/stack/database-design.svg",
      },
      { label: "REST APIs", iconSrc: "/images/Aboutus/stack/rest-api.svg" },
      { label: "Auth", iconSrc: "/images/Aboutus/stack/auth.svg" },
    ],
  },
  curriculum: {
    title: "Course Curriculum",
    subtitle: "Build Strong Node.js Skills Through Hands-on Backend Projects",
    modules: [
      {
        title: "Node.js Fundamentals",
        topics: [
          "Node runtime and npm basics.",
          "Modules, require and ES modules.",
          "File system and path APIs.",
          "Event loop and async patterns.",
        ],
      },
      {
        title: "Express.js Foundations",
        topics: [
          "Creating Express servers.",
          "Routing and middleware.",
          "Request/response lifecycle.",
          "Error handling middleware.",
        ],
      },
      {
        title: "REST API Design",
        topics: [
          "CRUD endpoint patterns.",
          "Status codes and response design.",
          "Validation and sanitization.",
          "API documentation basics.",
        ],
      },
      {
        title: "Databases & Models",
        topics: [
          "MongoDB / SQL connection basics.",
          "Schemas and models.",
          "Queries, filters and pagination.",
          "Relationships and data modeling.",
        ],
      },
      {
        title: "Authentication & Security",
        topics: [
          "JWT authentication flows.",
          "Password hashing practices.",
          "Role-based access control.",
          "Common security pitfalls.",
        ],
      },
      {
        title: "Advanced Backend Patterns",
        topics: [
          "File uploads and media handling.",
          "Email and notification hooks.",
          "Caching and performance basics.",
          "Logging and debugging.",
        ],
      },
      {
        title: "Testing & Deployment",
        topics: [
          "API testing workflows.",
          "Environment configs.",
          "Deploying Node apps.",
          "Process managers and monitoring.",
        ],
      },
      {
        title: "Projects & Interview Prep",
        topics: [
          "Build portfolio-ready backend projects.",
          "Code organization and folder structure.",
          "Integration with frontend clients.",
          "Interview prep for Node roles.",
        ],
      },
    ],
    highlights: [
      {
        title: "Node Fundamentals",
        body: "Learn runtime, modules, Express and middleware with practical examples.",
        icon: "book",
      },
      {
        title: "Real API Projects",
        body: "Build REST APIs, auth flows and database-backed services.",
        icon: "automation",
      },
      {
        title: "Secure Backends",
        body: "Implement JWT, validation and production-ready API patterns.",
        icon: "api",
      },
      {
        title: "Industry Certification",
        body: "Complete projects and receive a professional Node.js certificate.",
        icon: "cert",
      },
    ],
    seatMeta: [
      { label: "Next Batch", value: "12th January 2027", icon: "calendar" },
      { label: "Course Fee", value: "Shared on counselling · EMI available", icon: "fee" },
      { label: "Duration", value: "40-45 Hours", icon: "clock" },
      { label: "Schedule", value: "Weekday / Weekend", icon: "calendar" },
      { label: "Mode", value: "Online / Offline", icon: "laptop" },
    ],
  },
  training: {
    subtitle:
      "A structured learning path from Node basics to production APIs and job readiness.",
    steps: [
      {
        title: "Learn Node Fundamentals",
        body: "Understand runtime, Express, routing, and middleware with guided practice.",
      },
      {
        title: "Practice With Assignments",
        body: "Strengthen skills through API exercises, database tasks, and reviews.",
      },
      {
        title: "Build Industry Projects",
        body: "Create real backend projects with auth, APIs, and clean architecture.",
      },
      {
        title: "Prepare For Placement",
        body: "Get interview preparation, resume reviews, mock interviews, and career guidance.",
      },
    ],
  },
  enroll: {
    subtitle:
      "Join learners building modern Node.js skills for today's backend job market.",
    audiences: [
      {
        title: "Fresh Graduates",
        body: "Start your backend career with Node skills and internship support.",
        image: "/images/HomePage/freshGraduates.webp",
        icon: "backpack",
      },
      {
        title: "IT Professionals",
        body: "Developers upgrading to Node APIs and server-side JavaScript.",
        image: "/images/HomePage/workingProfessionals.webp",
        icon: "briefcase",
      },
      {
        title: "Career Switchers",
        body: "Transition into backend roles with a structured Node path.",
        image: "/images/HomePage/careerSwitchers.webp",
        icon: "switch",
      },
      {
        title: "Aspiring Engineers",
        body: "Students building API projects and full-stack readiness.",
        image: "/images/HomePage/practicalLearners.webp",
        icon: "graduation",
      },
    ],
  },
  why: {
    sectionId: "why-node",
    subtitle:
      "Your success is our priority from your first Express route to your first backend role.",
    points: [
      {
        icon: "award",
        title: "Career-Centric Coaching & Certification",
        body: "Node mentors check your Express routes, validation, and JWT flow, and the certificate follows a working API.",
        accent: true,
      },
      {
        icon: "projects",
        title: "Industrial Sponsored Projects",
        body: "Work on real API projects that mirror what hiring teams expect from Node developers.",
      },
      {
        icon: "briefcase",
        title: "Expert Placement Cell",
        body: "Mocks ask you to add a field to an API and say what status code a bad request should return.",
      },
      {
        icon: "sparkles",
        title: "Confidence Building",
        body: "You trace one request from the route to the database and explain where a password is hashed.",
      },
    ],
    image: "/images/Course/node/nodeCert.webp",
    imageAlt: "Node.js course certificate of completion",
  },
  footerCta: {
    titleBefore: "Ready to",
    titleAccent: "Power",
    titleAfter: "Your Backend?",
    body: "Enroll in the Node.js Masterclass Today!",
    primaryLabel: "Enroll Now",
    image: "/images/Course/node/backend.webp",
    imageAlt: "Node.js masterclass — backend API development visuals",
  },
};
