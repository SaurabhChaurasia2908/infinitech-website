import type { CoursePageContent } from "../types";

export const advjsCourse: CoursePageContent = {
  slug: "advjs",
  meta: {
    title: "Advanced JavaScript Course",
    description:
      "Master Advanced JavaScript at Infinitech. Learn ES6+, async patterns, DOM, and modern JS for frontend and full-stack careers in Mumbai.",
    keywords:
      "Advanced JavaScript course, JS training Mumbai, ES6, async JavaScript, Infinitech JavaScript",
  },
  hero: {
    titleBefore: "Master",
    titleAccent: "Advanced JavaScript:",
    titleAfter: "From Core Concepts to Modern ES Features",
    copy: "Strengthen your JavaScript foundation with closures, prototypes, async patterns, ES6+, and real DOM projects at Infinitech Training Institute. Ideal for developers leveling up before React, Angular, or Node.",
    image: "/images/Course/advJs/advanceJsBanner.webp",
    imageAlt: "Advanced JavaScript course banner with modern JS visuals",
  },
  overview: {
    subtitle: "Professional Advanced JavaScript Certification Program",
    body: "Go beyond basics and master how JavaScript really works. Learn deep language concepts, asynchronous programming, modular architecture, and browser APIs through hands-on projects and mentor feedback.",
    durationStrong: "35 Hours",
    durationNote: " (Flexible weekend/weekday batches)",
    image: "/images/Course/advJs/jsFooter.webp",
    imageAlt: "Advanced JavaScript coding and modern ES features",
    tools: [
      {
        label: "JavaScript",
        iconSrc: "/images/HomePage/stack/javascript.svg",
      },
      { label: "ES6+", iconSrc: "/images/HomePage/stack/javascript.svg" },
      { label: "HTML", iconSrc: "/images/HomePage/stack/html.svg" },
      { label: "CSS", iconSrc: "/images/HomePage/stack/css.svg" },
      { label: "APIs", iconSrc: "/images/HomePage/stack/apis.svg" },
      { label: "Node.js", iconSrc: "/images/HomePage/stack/nodejs.svg" },
    ],
  },
  curriculum: {
    title: "Course Curriculum",
    subtitle: "Build Deep JavaScript Skills Through Hands-on Practice",
    modules: [
      {
        title: "Javascript Fundamentals with Syntax",
        topics: [
          "script vs noscript tag.",
          "Javascript internal , external example.",
          "Javascript Basic Syntax.",
          "Javascript error checking using console.",
          "Javascript try and cache example.",
          "Javascript Hoisting.",
          "Javascript this (object) keyword.",
        ],
      },
      {
        title: " Javascript Control Structure and Loops",
        topics: [
          "Javascript if.",
          "Javascript if and else.",
          "Javascript nested if examples.",
          "Javascript for loop.",
          "Javascript while loop.",
          "Javascript Switch case.",
        ],
      },
      {
        title: "Javascript Operators",
        topics: [
          "Javascript Data type check using typeof keyword.",
          "Javascript Arithmetic operator.",
          "Javascript Logical operator.",
          "Javascript conditional operator ( == vs ===).",
        ],
      },
      {
        title: "Javascript Arrays , Objects & Events",
        topics: [
          "Javascript Array Creation.",
          "Javascript Array methods.",
          "Javascript Array extraction using for in loop.",
          "Javascript Array extraction using forEach loop.",
          "Javascript Array related examples.",
          "Javascript Custom JSON Object.",
          "Javascript Custom JSON Object using Object() class.",
          "Javascript Object extraction using for in loop.",
          "Javascript complex array with object example.",
          "Javascript Events with keyboard ,mouse and window related examples.",
        ],
      },
      {
        title: "Javascript Date Class",
        topics: [
          "Javascript getMonth() Method.", 
          "Javascript getDate() Method." ,
          "Javascript getDay() Method.",
          "Javascript getFullYear() Method.", 
          "Javascript getHours() Method .",
          "Javascript getSeconds() Method .",
          "Javascript getMinutes() Method .",
          "Javascript setMonth() Method .",
          "Javascript setDate() Method .",
          "Javascript setDay() Method .",
          "Javascript setFullYear() Method.", 
          "Javascript setHours() Method .",
          "Javascript setSeconds() Method .",
          "Javascript setMinutes() Method ",
        ],
      },
      {
        title: "Javascript Math Class",
        topics: [
          "Javascript abs() method .",
          "Javascript random() method .",
          "Javascript round() method .",
          "Javascript sqrt() method .",
          "Javascript pow() method.", 
          "Javascript min() method .",
          "Javascript max() method .",
        ],
      },
      {
        title: "JAVASCRIPT String",
        topics: [
          "Javascript Strings methods.",
          "Length property.",
          "toLowerCase() method.",
          "toUpperCase() method.",
          "eval() method.",
          "split() method.",
          "setInterval() method.",
          "setTimeout() method.",
          "replace() method.",
          "concat() method.",
          "trim() method.",
          "Javascript Number.",
          "Javascript Number Methods.", 
        ],
      },
      {
        title: "JAVASCRIPT Functions",
        topics: [
          "innerHTML propertyJavascript Custom Function.",
          "Javascript Function call using HTML Elements .",
          "Javascript Function with parameters .",
          "Javascript Function with return Keyword .",
          "Javascript Anonymous method.",
        ],
      },
      {
        title: "JAVASCRIPT Variable , Constant & Let Keyword",
        topics: [
          "Javascript Comments ( single line and multi line) .",
          "Javascript Variables.",
          "Javascript local variable and global variable.",
          "Javascript constant.",
          "Javascript let keyword , var keyword."
        ],
      },
      {
        title: "JAVASCRIPT Boxes",
        topics: [
          "Javascript alert() box.",
          "Javascript confirm() box.",
          "Javascript prompt() box .",
        ],
      },
      {
        title: "Javascript DOM HTML",
        topics: [
          "innerHTML property.",
          "innerText property.",
          "className property.",
          "Content property.",
          "write() methd.",
        ],
      },
      {
        title: "Javascript DOM Methods",
        topics: [
          "Document based getElementById() method.",
          "Document based getElementsByClassName() method.",
          "Document based getElementsByName() method.",
          "Document based getElementsByTagName() method.",
          "Document based querySelector() method by tag.",
          "Document based querySelector() method by id.",
          "Document based querySelector() method by class.",
        ],
      },
      {
        title: "Javascript DOM Node",
        topics: [
          "DOM createElement() method.",
          "DOM createTextNode() method.",
          "DOM appendChild() method.",
          "DOM insertBefore() method.",
          "DOM removeChild() method.",
          "DOM replaceChild() method.",
        ],
      },
      {
        title: "JAVASCRIPT DOM Navigation",
        topics: [
          "DOM nextElementSibling Property.",
          "DOM previousElementSibling Property.",
          "DOM parentNode Property.",
          "DOM firstChild property.",
          "DOM lastChild property.",
          "DOM childNodes.",
        ],
      },
      {
        title: "Javascript DOM Events & Event Listener",
        topics: [
          "Onclick() method.",
          "Onmouseover() method.",
          "Onmouseout() method.",
          "Onkeyup() method.",
          "Onblur() example.",
          "Onfocus() example.",
          "Onmousemove() example.",
          "Onload() example.",
          "Onresize() example.",
          "Onkeyup() example with keyCode property .",
          "addEventListener() Method.",
          "removeEventListener() Method.",
        ],
      },
      {
        title: "JAVASCRIPT Additional Functionalities",
        topics: [
          "DOM CSS Example using CSS property.",
          "Javascript Window Object Examples.",
          "Javascript localStorage Examples.",
          "Javascript Screen Object Examples.",
          "Javascript isNaN() Method.", 
          "Javascript toFixed() Method.",
          "Javascript parseInt() Method.",
          "Javascript Number() Method.",
          "Javascript parseFloat() Method.",
        ],
      },
      {
        title: "JAVASCRIPT document Object Model Element",
        topics: [
          "DOM Selector by tag Name.",
          "DOM Selector by ID.",
          "DOM Selector by Class name.",
          "DOM Selector by Name.",
        ],
      },
      {
        title: "Javascript Object Oriented Programming",
        topics: [
          "Javascript Class.",
          "Class as unnamed/li> .",
          "Class with Properties.",
          "Class with methods.",
          "Difference between method & function.",
          "Inheritance In OOPs.",
          "Multilevel inheritance.",
          "Multiple inheritance ? and remedy.",
          "This keyword in OOPS.",
          "constructor in OOPS.",
          "Dependency Injection.",
          "Extends keyword.",
          "Implementation of OOPs.",
          "super() keyword.",
          "Method overriding.",
          "Static keyword in OOPs.",
        ],
      },
      {
        title: "Ajax",
        topics: [
          "This keyword in OOPS.",
          "constructor in OOPS.",
          "Dependency Injection.",
          "Extends keyword.",
          "Implementation of OOPs.",
          "super() keyword.",
          "Method overriding.",
          "Static keyword in OOPs.",
        ],
      },
      {
        title: "JSON",
        topics: [
          "In-depth, project-driven coverage with hands-on exercises, assignments and code reviews. Live doubt support included. ",
        ],
      },
      {
        title: "Arrow & Anonymous Function",
        topics: [
          "In-depth, project-driven coverage with hands-on exercises, assignments and code reviews. Live doubt support included. ",
        ],
      },
      {
        title: "Event Bubbling",
        topics: [
          "In-depth, project-driven coverage with hands-on exercises, assignments and code reviews. Live doubt support included. ",
        ],
      },
      {
        title: "Hoisting",
        topics: [
          "In-depth, project-driven coverage with hands-on exercises, assignments and code reviews. Live doubt support included.",
        ],
      },
      {
        title: "map(), reduce() & filter() Function",
        topics: [
          "In-depth, project-driven coverage with hands-on exercises, assignments and code reviews. Live doubt support included. .",
        ],
      },
    ],
    highlights: [
      {
        title: "JS Deep Dive",
        body: "Master closures, prototypes, scope and modern ES features.",
        icon: "book",
      },
      {
        title: "Async Mastery",
        body: "Work confidently with promises, async/await and Fetch.",
        icon: "automation",
      },
      {
        title: "DOM & APIs",
        body: "Build interactive browser apps with real API integration.",
        icon: "api",
      },
      {
        title: "Industry Certification",
        body: "Complete projects and receive a professional JS certificate.",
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
      "A structured path from JavaScript fundamentals to advanced patterns and job-ready projects.",
    steps: [
      {
        title: "Learn Advanced JS Concepts",
        body: "Understand how JavaScript works under the hood with guided practice.",
      },
      {
        title: "Practice With Assignments",
        body: "Strengthen skills through coding drills, DOM tasks, and reviews.",
      },
      {
        title: "Build Industry Projects",
        body: "Create interactive apps using modern JS, APIs, and clean structure.",
      },
      {
        title: "Prepare For Placement",
        body: "Get interview preparation, resume reviews, and career guidance.",
      },
    ],
  },
  enroll: {
    subtitle:
      "Join learners leveling up JavaScript for frontend, full-stack, and interview success.",
    audiences: [
      {
        title: "Fresh Graduates",
        body: "Build a strong JS foundation before specializing in frameworks.",
        image: "/images/HomePage/freshGraduates.webp",
        icon: "backpack",
      },
      {
        title: "IT Professionals",
        body: "Developers sharpening deep JS skills for modern frameworks.",
        image: "/images/HomePage/workingProfessionals.webp",
        icon: "briefcase",
      },
      {
        title: "Career Switchers",
        body: "Transition into tech with a solid Advanced JavaScript path.",
        image: "/images/HomePage/careerSwitchers.webp",
        icon: "switch",
      },
      {
        title: "Aspiring Engineers",
        body: "Students mastering JS before React, Angular, or Node courses.",
        image: "/images/HomePage/practicalLearners.webp",
        icon: "graduation",
      },
    ],
  },
  why: {
    sectionId: "why-advjs",
    subtitle:
      "Your success is our priority from your first closure to your next framework leap.",
    points: [
      {
        icon: "award",
        title: "Career-Centric Coaching & Certification",
        body: "Mentors ask you to predict a closure or a Promise chain before they sign the JavaScript certificate.",
        accent: true,
      },
      {
        icon: "projects",
        title: "Industrial Sponsored Projects",
        body: "Work on real JS projects that mirror what hiring teams expect from strong JavaScript developers.",
      },
      {
        icon: "briefcase",
        title: "Expert Placement Cell",
        body: "Interview drills use real JavaScript questions: this, async bugs, and a DOM update that runs twice.",
      },
      {
        icon: "sparkles",
        title: "Confidence Building",
        body: "You explain event loop order out loud, because that is the question that follows a JavaScript coding task.",
      },
    ],
    image: "/images/Course/advJs/javascriptCert.webp",
    imageAlt: "Advanced JavaScript course certificate of completion",
  },
  footerCta: {
    titleBefore: "Ready to",
    titleAccent: "Level Up",
    titleAfter: "Your JS?",
    body: "Enroll in the Advanced JavaScript Masterclass Today!",
    primaryLabel: "Enroll Now",
    image: "/images/Course/advJs/advJs.webp",
    imageAlt: "Advanced JavaScript masterclass — modern coding visuals",
  },
};
