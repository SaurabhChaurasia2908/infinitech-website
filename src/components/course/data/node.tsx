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
    durationStrong: "35 Hours",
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
        title: "Node initial setups & Important topics",
        topics: [
          "Introduction to node js.",
          "Installation of node js on different platform ( windows , linux and Mac OS).",
          "Node Js and V8 Engine.",
          "Node Js with Global Objects.",
          "Node Js Functions as Expression.",
          "Node Js Custom Module.",
          "Node Js Require().",
          "Node Js Module Patterns.",
          "Node Js Event Emitters.",
          "Node Js Reading and Writing Files with Synchronous Pattern.",
          "Node Js Reading and Writing Files with Asynchronous Pattern.",
          "Node Js Creating and Removing Directories.",
          "Node Js Server and Clients.",
          "Node Js Create Your own Server with user defined ports.",
          "Node Js Streams and Buffers.",
          "Node Js Reading and Writing Streams.",
          "Node Js Pipes.",
        ],
      },
      {
        title: "Node Routing Using Epress and rendering page",
        topics: [
          "Node Js Embed With HTML Pages.",
          "Node Js Embed With JSON data.",
          "Node Js Routing.",
          "Node Js Package Manager (npm).",
          "Node Js package.json file.",
          "Node Js with Nodemon package.",
          "Node Js With Express Framework.",
          "Node Js With Express Routes.",
          "Node Js With Ejs Template Engine.",
          "Node Js Templating.",
          "Node Js Middleware.",
          "Node Js Query String.",
          "Node Js POST Request.",
          "Node Js with NoSQL ( MongoDB ).",
          "Node Js with MySQL.",
          "Node Js CRUD ( Insert , update ,delete , Select ).",
          "Node Js Cookie Parser.",
          "Node Js Session.",
          "Node Js with body-parser (For Passing JSON and url-encoded Data).",
          "Node Js with multer ( For File Uploading).",
          "Node Js with MongoDB.",
          'Node Js with Express JS.',
        ],
      },
      {
        title: "Express JS",
        topics: [
          "Express JS Environment.",
          "Express JS basic Hello World.",
          "Express JS render().",
          "Express JS send().",
          "Express JS basic Routing.",
          "Express JS Routing with parameters.",
          "Express JS Routing with HTTP Methods (get,post,delete,put).",
          "Express JS Routing with complex url building.",
          "Express JS Routing with Middleware ( use() , set() ).",
          "Express JS Static Files.",
          "Express JS with cookie parser.",
          "Express JS with session.",
        ],
      },
      {
        title: "Node JS with Template Engine Ejs or Jade",
        topics: [
          "Node Js with Mysql.",
          "Node Js with Mysql Connection.",
          "Node Js with Mysql Disconnection.",
          "Node Js with Mysql Insert Using Forms.",
          "Node Js with Mysql Select and Show in Table Format.",
          "Node Js with Mysql Delete Records from database,",
          "Node Js with Mysql Edit / Update Data Using Forms.",
        ],
      },
      {
        title: "Mongo DB",
        topics: [
          "MongoDb Path and Mongochef.",
          "Mongodb create and drop database.",
          "MongoDb create and drop collections.",
          "MongoDb insert.",
          "MongoDb query documents.",
          "MongoDb AND OR Condition.",
          "MongoDb up date Documents.",
          "MongoDb Remove Documents.",
          "MongoDb Selecting fields.",
          "MongoDb limit,skip and sort.",
          "MongoDb indexing.",
          "MongoDb Aggregation.",
          "MongoDb backup and restore.",
        ],
      },
      {
        title: "Node With MongoDB Using MiddleWare",
        topics: [
          "Use of monk middleware.",
          "Connecting Data from Monk to MongoDB.",
          "Generating Queries Using Nodejs routes.",
          "Sending data from template engine to mongodb using monk.",
          "Receiving data from template engine to mongodb using monk.",
          "Generating Crud operation.",
        ],
      },
      {
        title: "Usage of Other MiddleWares",
        topics: [
          "Nodemailer middleware for mailing process.",
          "Node rest client middleware for api integration.",
          "Integration of payment gateway.",
          "Integration of SMS gateway.",
          "Integration of CORS middleware for cross domain data transfer.",
        ],
      },
      {
        title: "Usage of Ajax in Node Express JS",
        topics: [
          "Integration of jquery using static path.",
          "Integration of bootstrap using static path.",
          "CRUD operation using Ajax JQUERY.",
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
      { label: "Next Batch", value: "5th of every month", icon: "calendar" },
      { label: "Course Fee", value: "Shared on counselling · EMI available", icon: "fee" },
      { label: "Duration", value: "35 Hours", icon: "clock" },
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
