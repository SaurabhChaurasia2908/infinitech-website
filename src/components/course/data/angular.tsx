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
    durationStrong: "35 Hours",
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
        title: "Angular Initial Setup & Important Topics",
        topics: [
          "Angular Cli Introduction.",
          "Installation of Node js.",
          "Introduction to npm .",
          "Difference between angularjs and Latest Version.",
          "list of ng command.",
          "setting up a project with ng command.",
          "updation of angular with mismatch of angular cli.",
          "creation of first app with ng new command.",
          "installation of node module if require.",
          "project folder structure explanation.",
          "introduction to package.json.",
          "about main.ts , index.html.",
          "Initial bootstrapping of module i.e app.module.ts.",
          "initialization of app-root directive.",
          "Edition of the first App.",
          "Introduction to typescript & protractor.",
          "about jasmine & karma for unit testing module.",
        ],
      },
      {
        title: "Angular Component",
        topics: [
          "How angular app will get loaded and started.",
          "about angular component and how it is connected to module.",
          "creating first component using ng command.",
          "explanation of root component.",
          "difference between root component and other component.",
          "angular component with template file (i.e. HTML File).",
          "angular component with presentation file (i.e. CSS File).",
          "angular component with controller file (i.e. typescript File).",
          "Understanding of Role of AppModule and Component Decoration.",
          "Creation of component with sub component.",
          "Working with component template & Styles.",
          "Understanding of component selector , how to implement selector in template.",
          "implementation component for real world example.",
        ],
      },
      {
        title: "Angular binding",
        topics: [
          "What is data binding in Angular.",
          "Angular with string interpolation to output text in template.",
          "Angular property binding.",
          "Angular property binding vs string interpolation.",
          "Angular Event binding.",
          "Bindable properties and events.",
          "Event binding to pass data between template and typescript.",
          "two way binding using ngModel.",
          "Form Module require to apply two way binding.",
          "Combining all binding With Form.",
          "Class binding in angular.",
          "Style binding in angular.",
        ],
      },
      {
        title: "Understanding of directive in Angular",
        topics: [
          "ngIf directive to show data on template with condition.",
          "ngIf and Else directive to show data on template with condition.",
          "ngIf and Else directive with ng-template directive.",
          "ngFor Directive show or iterate array and objects from typescript file.",
          "ngFor Directive with first index , last index , odd indexing , even indexing.",
          "styling elements dynamically with the help of ngStyle directive.",
          "applying ngClass dynamically to the template.",
        ],
      },
      {
        title: "Angular Debugging",
        topics: [
          "understanding angular error message.",
        ],
      },
      {
        title: "Angular Custom service and Dependency Injection",
        topics: [
          "Service Module Introduction.",
          "Need of Service in Angular to avoid duplication of data in components.",
          "Creating service using ng command.",
          "Importing service in app.module.ts and registering as a provider.",
          "Injecting service into components.",
          "Implementation of service in project with components.",
        ],
      },
      {
        title: "Angular Pipes",
        topics: [
          "Introduction and why pipes are useful in Angular.",
          "Using pipes.",
          "pipes with parameter.",
          "chaining multiple pipes.",
          "creating custom pipe.",
          "creating filter pipe.",
          "understanding of async pipe.",
        ],
      },
      {
        title: "Angular Http Request",
        topics: [
          "Angular with Http Module to get and send data on server side.",
          "Introduction of HttpClientModule.",
          "Introduction of HttpClient Class.",
          "Angular Http Module work in Single page Application.",
          "Importing Http and Response Modules in app.module.ts.",
          "Registering Http and Request Object in Import Section.",
          "Injecting Response and Http Module in Component class as an injector.",
          "Getting Data from Server side technology using get() method.",
          "Sending Data to Server side technology using post() method.",
          "Sending headers to send data.",
          "Registering headers and importing in components and modules.",
          "Transform Responses Easily with Observable Operators.",
          "Catching Http Errors.",
        ],
      },
      {
        title: "Angular Routing",
        topics: [
          "Module Introduction and need of routing in single page application.",
          "Setting up and loading routes in app.module.ts.",
          "importing routes and registering in module.",
          "navigating links and setting all routes in module file.",
          "applying routing links in template.",
          "understanding navigation path .",
          "use of routerLink instead of href to route multiple pages.",
          "use of ActivateRouter link to identify current active page.",
          "Passing parameters using angular routes.",
          "Fetching route parameter to component typescript file using.",
          "ActivateRoute module.",
          "passing query parameters and fragments.",
          "Retrieving query parameters and fragments.",
          "router-outlet directive to show route pages components.",
        ],
      },
      {
        title: "Angular Observable",
        topics: [
          "Module introduction and built in angular observable.",
          "building first simple Observable.",
          "building first simple Observable from scratch.",
          "Unsubscribe.",
          "Using Subject to pass and listen to data.",
          "Understanding of observable parameter.",
        ],
      },
      {
        title: "Angular Reactive from Validation",
        topics: [
          "Importance Of Reactive Form validation.",
          "Usage of Angular FormControl , Form Builder , Validation.",
        ],
      },
      {
        title: "Angular Directives",
        topics: [
          "Structural directives.",
          "Attribute directives.",
          "Custom directives .",
          "HostListener.",
          "HostBinding.",
        ],
      },
      {
        title: "Service and Dependency Injection",
        topics: [
          "Services.",
          "Dependency Injection.",
          "Dependency Injection.",
          "Providers.",
        ],
      },
      {
        title: "RxJS",
        topics: [
          "Observables.",
          "Observer.",
          "Subjects Class.",
          "Operators.",
          "fork().",
          "debounceTime().",
          "distinctUntilChange().",
        ],
      },
      {
        title: "Angular Signals",
        topics: [
          "signal().",
          "computed().",
          "effect() .",
          "Signal Based State Management.",
          "NgRx basics.",
        ],
      },
      {
        title: "Decorators",
        topics: [
          "Input().",
          "Output().",
        ],
      },
      {
        title: "Angular Life Cycle Hook",
        topics: [
          "ngOnChanges().",
          "ngOnInit().",
          "ngDoCheck().",
          "ngAfterViewInit() .",
          "ngAfterViewChecked().",
          "ngOnDestroy().",
        ],
      },
      {
        title: "Deployment",
        topics: [
          "Production build.",
          "Environment configuration.",
          "Deploy Angular app.",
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
      { label: "Next Batch", value: "5th of every month", icon: "calendar" },
      { label: "Course Fee", value: "Shared on counselling · EMI available", icon: "fee" },
      { label: "Duration", value: "35 Hours", icon: "clock" },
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
