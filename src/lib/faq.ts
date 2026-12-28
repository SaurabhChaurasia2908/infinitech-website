export type FaqItem = {
  question: string;
  answer: string;
};

export const HOME_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Does Infinitech guarantee an internship for all students?",
    answer:
      "Yes. Every student enrolled in any of our programmes receives a structured internship as part of their training. It is not optional, it is built in.",
  },
  {
    question: "What courses does Infinitech offer?",
    answer:
      "We offer industry-focused programmes including Full Stack Development, Python Development, React JS, Angular, Advanced JavaScript, AWS Cloud, Node.js, and UI/UX Design.",
  },
  {
    question: "How long are the courses?",
    answer:
      "Most programmes run between 3 to 6 months depending on the track, with weekday and weekend batch options available.",
  },
  {
    question: "Is the training available online?",
    answer:
      "Yes. Infinitech offers both classroom and online live batches so you can learn in the format that fits your schedule.",
  },
  {
    question: "Do I need prior coding experience to join?",
    answer:
      "No. Our programmes are designed for beginners as well as career switchers, starting from fundamentals and progressing to real projects.",
  },
  {
    question: "Which companies hire from Infinitech?",
    answer:
      "Our students have been placed with hiring partners across product and service companies, including major IT firms and growing startups.",
  },
  {
    question: "Are EMI or installment payment options available?",
    answer:
      "Yes. Flexible EMI and installment plans are available. The exact course fee is shared on the free counselling call, before you enrol.",
  },
];

export const ABOUT_FAQ_ITEMS: FaqItem[] = [
  {
    question: "When was Infinitech founded?",
    answer:
      "Infinitech Training Institute was founded in 2018 in Mulund West, Mumbai, by Jigar Pandya.",
  },
  {
    question: "Who teaches the programmes?",
    answer:
      "Classes are led by working mentors, including founder Jigar Pandya, who has 18+ years in software engineering and has personally mentored 7,000+ learners.",
  },
  {
    question: "Where is the campus?",
    answer:
      "The classroom centre is Office No. 1205, Manisha Corporate Park, M.G. Road, opposite Mulund Station, Mulund West, Mumbai 400080. Live online batches run on the same curriculum.",
  },
  {
    question: "How is Infinitech different from a typical coaching class?",
    answer:
      "Training is project-based. You leave with code or design work you can show, a structured internship, and placement support, rather than only recorded lectures.",
  },
  {
    question: "How many students has Infinitech trained?",
    answer:
      "More than 10,000 students have trained with Infinitech, and 500+ students have been placed with IT hiring partners.",
  },
];

export const PLACEMENT_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Does Infinitech guarantee a job?",
    answer:
      "No. Infinitech guarantees a structured internship inside the programme and provides placement support. A job offer depends on your projects, interviews, and the hiring partner.",
  },
  {
    question: "How many students have been placed?",
    answer:
      "500+ students have been placed in IT firms and product companies. That figure is separate from the 500+ hiring partners the placement cell works with.",
  },
  {
    question: "What does the placement cell actually do?",
    answer:
      "The cell reviews your resume, runs mock interviews, shares relevant openings with hiring partners, and helps you present the projects you built during training.",
  },
  {
    question: "When does placement support start?",
    answer:
      "Interview practice starts during the course. Referrals begin after you complete the required projects and the built-in internship.",
  },
  {
    question: "Which roles do students interview for?",
    answer:
      "Typical roles include Python developer, React or Angular frontend developer, Node.js backend developer, AWS cloud support, and UI/UX designer, depending on the track you finish.",
  },
];

export const CONTACT_FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I reach the Mulund West centre?",
    answer:
      "We are in Manisha Corporate Park on M.G. Road, opposite Mulund Station. From the West exit, walk toward M.G. Road; the tower is across from the station. Take the lift to the 12th floor, Office 1205.",
  },
  {
    question: "Is parking available nearby?",
    answer:
      "Visitor parking is available in Manisha Corporate Park on a first-come basis. Paid public parking and pay-and-park lots sit around Mulund Station and M.G. Road if the basement is full.",
  },
  {
    question: "When should I visit for counselling?",
    answer:
      "Walk-ins and booked demos run Monday–Saturday 10:30 AM–8:30 PM and Sunday 10:00 AM–2:00 PM. Book a free demo on this page so a trainer can prepare your counselling slot.",
  },
  {
    question: "Can I join an online batch if I cannot come to Mumbai?",
    answer:
      "Yes. Live online weekday and weekend batches follow the same curriculum as the classroom. Call or WhatsApp +91 9619 404 202 to match a batch.",
  },
];

export const BLOG_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who writes these articles?",
    answer:
      "Infinitech mentors write the guides from classroom and placement experience, led by founder Jigar Pandya.",
  },
  {
    question: "Are the articles a substitute for the courses?",
    answer:
      "No. The articles explain career choices and learning paths. The courses add live projects, mentor feedback, an internship, and placement support.",
  },
  {
    question: "How often is the blog updated?",
    answer:
      "New career and technology guides are published when the curriculum or hiring expectations change. Each article shows its published date.",
  },
  {
    question: "Can I ask a mentor about something I read here?",
    answer:
      "Yes. Book a free demo from the contact page and mention the article. A trainer will answer it in the counselling call.",
  },
];

export const COURSE_FAQ_ITEMS: Record<string, FaqItem[]> = {
  fullstack: [
    { question: "Add question 1", answer: "Add answer." },
    { question: "Add question 2", answer: "Add answer." },
    { question: "Add question 3", answer: "Add answer." },
  ],
  mern: [
    { question: "Add question 1", answer: "Add answer." },
    { question: "Add question 2", answer: "Add answer." },
    { question: "Add question 3", answer: "Add answer." },
  ],
  mean: [
    { question: "Add question 1", answer: "Add answer." },
    { question: "Add question 2", answer: "Add answer." },
    { question: "Add question 3", answer: "Add answer." },
  ],
  python: [
    {
      question: "What will I build in the Python course?",
      answer:
        "You write scripts that automate Excel and email, call REST APIs, and package small business tools. Those projects are what you show in Python developer interviews.",
    },
    {
      question: "How long is the Python programme?",
      answer:
        "The classroom and live-online track is 35 hours, with weekday and weekend batches. New intakes start on the 5th of every month.",
    },
    {
      question: "What is the Python course fee?",
      answer:
        "The fee is confirmed on the free counselling call, along with EMI and installment options. It is not collected on this website.",
    },
    {
      question: "Do I need programming experience for Python?",
      answer:
        "No. The first modules cover syntax, logic, and data structures. People from non-IT backgrounds start here before moving to automation and APIs.",
    },
    {
      question: "Which jobs does this Python track prepare me for?",
      answer:
        "Junior Python developer, automation engineer, and backend trainee roles. Placement support starts after your internship project is complete.",
    },
  ],
  react: [
    {
      question: "What React projects will I finish?",
      answer:
        "You build component-based interfaces with hooks, routing, and REST API integration, then polish them into portfolio apps a frontend interviewer can click through.",
    },
    {
      question: "How long is the React JS course?",
      answer:
        "Plan for 35 hours. Weekday and weekend batches are available, and new intakes start on the 5th of every month.",
    },
    {
      question: "What does the React course cost?",
      answer:
        "Fees and EMI plans are shared on the counselling call before you reserve a seat. The website does not charge you.",
    },
    {
      question: "Should I know JavaScript before React?",
      answer:
        "Basic HTML, CSS, and JavaScript help. If those are new, start with the Advanced JavaScript course, then join React.",
    },
    {
      question: "Is React taught with Next.js?",
      answer:
        "The core is React itself: JSX, hooks, state, and routing. Next.js is introduced only after those fundamentals are solid.",
    },
  ],
  angular: [
    {
      question: "What Angular skills are on the syllabus?",
      answer:
        "TypeScript, Angular CLI, components, services, dependency injection, routing, reactive forms, and RxJS, practised in multi-page SPA projects.",
    },
    {
      question: "How long is the Angular course?",
      answer:
        "The programme runs 35 hours. New classroom and online intakes start on the 5th of every month.",
    },
    {
      question: "Where do I see the Angular fee?",
      answer:
        "A counsellor shares the current fee and EMI schedule on the demo call. Nothing is billed from the course page.",
    },
    {
      question: "Is TypeScript taught inside the Angular course?",
      answer:
        "Yes. TypeScript is the first block, because every Angular module after that is written in it.",
    },
    {
      question: "Who is this Angular course for?",
      answer:
        "Graduates and working developers who want enterprise frontend roles that ask for Angular, TypeScript, and RxJS rather than React.",
    },
  ],
  advjs: [
    {
      question: "How is Advanced JavaScript different from a beginner JS class?",
      answer:
        "You study execution context, closures, prototypes, ES6+, Promises, and async/await, then use them in browser projects. Syntax drills are not the focus.",
    },
    {
      question: "How long is Advanced JavaScript?",
      answer:
        "The track is 35 hours. New batches start on the 5th of every month.",
    },
    {
      question: "What is the fee for Advanced JavaScript?",
      answer:
        "The fee is quoted on the counselling call, with installment options. Enrolment on the site only requests a callback.",
    },
    {
      question: "Will this course help me before React or Node?",
      answer:
        "Yes. Closures, async code, and the DOM are the language skills both the React and Node.js courses assume.",
    },
    {
      question: "What should I already know?",
      answer:
        "You should be comfortable with variables, functions, and basic HTML. The course then explains why JavaScript behaves the way it does.",
    },
  ],
  aws: [
    {
      question: "Which AWS services will I use?",
      answer:
        "Labs cover IAM, EC2, S3, RDS, VPC networking, Lambda, and API Gateway. You deploy and check a small application instead of only watching console tours.",
    },
    {
      question: "How long is the AWS course?",
      answer:
        "Expect 35 hours of live labs. New intakes start on the 5th of every month.",
    },
    {
      question: "Does the fee include an AWS certification exam?",
      answer:
        "The course fee, shared on the counselling call, covers Infinitech training and a course certificate. A separate Amazon exam voucher is not included unless the counsellor confirms it for your batch.",
    },
    {
      question: "Do I need a cloud background?",
      answer:
        "No. The opening modules explain regions, accounts, and IAM before you touch EC2 or Lambda.",
    },
    {
      question: "Can I take AWS online?",
      answer:
        "Yes. Online and classroom batches use the same labs. You need a laptop and the AWS free tier guidance your mentor shares.",
    },
  ],
  node: [
    {
      question: "What backend projects are in the Node.js course?",
      answer:
        "You design REST APIs with Express, model data in MongoDB or SQL, and add JWT authentication. The internship uses one of those services.",
    },
    {
      question: "How long is the Node.js programme?",
      answer:
        "The course is 35 hours. New batches start on the 5th of every month.",
    },
    {
      question: "What is the Node.js course fee?",
      answer:
        "Fees and EMI are explained on the free counselling call. Use the contact form to request a callback — nothing is billed on the website.",
    },
    {
      question: "Do I need JavaScript first?",
      answer:
        "Yes. You should know functions, objects, and asynchronous JavaScript. Take Advanced JavaScript first if that foundation is missing.",
    },
    {
      question: "Which roles does Node.js training target?",
      answer:
        "Junior backend and full-stack roles that ask for Express APIs, databases, and authentication, with placement mocks focused on those topics.",
    },
  ],
  ux: [
    {
      question: "What will my UI/UX portfolio contain?",
      answer:
        "Case studies that show research, information architecture, Figma wireframes, a visual UI, and a clickable prototype. Mentors review the story, not only the screens.",
    },
    {
      question: "How long is the UI/UX course?",
      answer:
        "The programme is 35 hours. New online and classroom intakes start on the 5th of every month.",
    },
    {
      question: "What does UI/UX training cost?",
      answer:
        "The current fee and installment plan are shared during counselling. You can book that call without paying on the website.",
    },
    {
      question: "Do I need to know how to code?",
      answer:
        "No. The course is design-led: research, Figma, prototyping, and presentation. Coding is not a prerequisite.",
    },
    {
      question: "Is Figma included?",
      answer:
        "You use Figma for wireframes, components, and prototypes. A Figma account is required; the counsellor will tell you which plan the batch uses.",
    },
  ],
};
