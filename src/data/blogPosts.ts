export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  image: string;
  category: "Career Roadmap" | "Frontend" | "Backend" | "Full Stack";
  datePublished: string;
  sections: BlogSection[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "best-programming-languages-2026",
    title: "Best Programming Languages to Learn in 2026",
    description:
      "How to pick a first language from the roles Mumbai hiring partners actually interview for.",
    image: "/images/HomePage/bestProgramming.webp",
    category: "Career Roadmap",
    datePublished: "2026-01-15",
    sections: [
      {
        heading: "Start from the job, not the language ranking",
        paragraphs: [
          "A language is worth learning in 2026 when junior roles in your city ask for it and you can show a project in it. Rankings that list twenty languages do not tell you what a Mulund or Mumbai hiring partner will test in a first interview.",
          "At Infinitech the tracks that map to current junior interviews are Python, JavaScript with React or Angular, Node.js, and, for design roles, UI/UX rather than a language at all. AWS is a skill you add after you can build something to deploy.",
        ],
      },
      {
        heading: "Python if you want automation or a gentle first language",
        paragraphs: [
          "Python reads close to English, so it is a practical first language for freshers and career switchers. The work you should practise is not only syntax. Automate a spreadsheet, send a templated email, and call a public API.",
          "Those three exercises match the Python course projects and the tasks junior Python and automation roles ask about. If data science is the goal, this foundation still comes before libraries.",
        ],
      },
      {
        heading: "JavaScript if you want to build what users click",
        paragraphs: [
          "JavaScript is the language of the browser. Learn how functions, arrays, and async code behave before you pick React or Angular. Skipping that step is why many beginners can copy a component and still fail a debugging round.",
          "After that, choose one frontend library and stay with it long enough to ship two interfaces. React is the wider junior market. Angular is the better bet when you want enterprise teams that already standardise on TypeScript.",
        ],
      },
      {
        heading: "A simple way to decide this month",
        paragraphs: [
          "If you like visible screens, start with JavaScript and React. If you like scripts and data, start with Python. If you already write JavaScript and want the server side, move to Node.js. If you think in flows and layout rather than code, take UI/UX.",
          "Whichever you pick, the hiring signal is the same: a small project you can explain, a structured internship, and interview practice. The language is the tool. The project is the evidence.",
        ],
      },
    ],
  },
  {
    slug: "full-stack-developer-career-guide",
    title: "Full Stack Developer Career Guide Everything You Need to Know",
    description:
      "What full stack means in a junior interview, which skills to learn in order, and how to talk about salary without guessing.",
    image: "/images/HomePage/fullStackBlogs.webp",
    category: "Full Stack",
    datePublished: "2026-02-04",
    sections: [
      {
        heading: "Full stack means you can ship both sides of one feature",
        paragraphs: [
          "A full stack developer can build the screen, the API behind it, and the data that screen reads. Junior postings in India often say full stack when they really want a React or Angular frontend plus a Node or Python API.",
          "You do not need five frameworks. You need one frontend, one backend, one database, and Git. Depth in that set beats a CV that names every tool from a poster.",
        ],
      },
      {
        heading: "Learn in an order that produces a project",
        paragraphs: [
          "Start with HTML, CSS, and JavaScript so the interface is yours. Add React or Angular next. Then build the API with Node.js and Express, or with Python if that is the backend your target companies use. Store data in MongoDB or MySQL and protect routes with real authentication, not a hardcoded password.",
          "Deploy once, even to a simple host. Interviewers ask what happens after the code runs on your laptop. AWS basics such as S3 and a single server answer that question.",
        ],
      },
      {
        heading: "Salary talk should follow proof",
        paragraphs: [
          "Fresher full stack offers in Mumbai vary with the company, your projects, and how you handle a live coding round. Quoting a single package from a blog is how candidates walk into interviews with a number they cannot defend.",
          "Ask the counsellor or the placement cell for the range recent Infinitech students actually heard, then negotiate from your project. 500+ students have been placed; the offer still depends on the interview.",
        ],
      },
      {
        heading: "What to put on the first full stack CV",
        paragraphs: [
          "List two projects. For each one, write the user problem, the frontend, the API routes, and the database. Link the repository and a deployed URL. Mention the internship separately from the course projects.",
          "Leave off tools you only watched in a video. If a hiring partner asks you to add a field to the API, you should be able to do it without opening the tutorial you copied.",
        ],
      },
    ],
  },
  {
    slug: "first-it-job-with-no-experience",
    title: "How to Get Your First IT Job With No Experience",
    description:
      "A fresher plan: skills, a project, an internship, and the interview habits that matter more than years on a CV.",
    image: "/images/HomePage/job.webp",
    category: "Career Roadmap",
    datePublished: "2026-02-20",
    sections: [
      {
        heading: "No experience means no proof, and proof can be built",
        paragraphs: [
          "Hiring partners reject freshers when the CV lists a course and nothing the candidate can demo. They are not asking for five years. They are asking for evidence that you can work on a ticket with a teammate.",
          "That evidence is a finished project, a short internship, and the ability to explain your own code. Infinitech builds the internship into the programme so it is not an extra hunt after the certificate.",
        ],
      },
      {
        heading: "Pick one role and ignore the rest for 90 days",
        paragraphs: [
          "Apply as a Python developer, a React developer, or a UI/UX designer, not as all three. Mixed applications make the portfolio look unfinished. The placement cell can only refer you for roles that match the track you completed.",
          "Spend the training on that track's projects. A single well-explained automation tool or interface beats four half-finished repos.",
        ],
      },
      {
        heading: "Treat the internship like the first job",
        paragraphs: [
          "Show up, push code to Git, and ask for review. The internship is where you learn to read someone else's requirement and deliver a small change. That story is what you tell when the interviewer says you have no experience.",
          "Keep a weekly note of what you shipped. Those notes become the bullet points on your CV and the answers in a mock interview.",
        ],
      },
      {
        heading: "How the first interview usually goes",
        paragraphs: [
          "Expect a project walkthrough, a few language questions, and a simple problem on paper or a shared editor. Communication matters as much as the syntax. Practise saying what you tried when the code failed.",
          "Infinitech's placement support is mock interviews and introductions to hiring partners. It is not a promise that every student receives an offer. Complete the work, then use the mocks.",
        ],
      },
    ],
  },
  {
    slug: "frontend-roadmap-for-beginners",
    title: "Frontend Roadmap for Beginners",
    description:
      "The HTML, CSS, JavaScript, and React sequence beginners should follow before they collect more libraries.",
    image: "/images/HomePage/bestProgramming.webp",
    category: "Frontend",
    datePublished: "2026-03-10",
    sections: [
      {
        heading: "HTML and CSS are the layout, not a warm-up to skip",
        paragraphs: [
          "A frontend interview still starts with a page that has to work without a framework. Learn semantic HTML, the box model, Flexbox, and a simple responsive layout. If you cannot centre a card and stack it on a phone, React will only hide the gap.",
          "Build one static page for a real topic you know, such as a course brochure or a cafe menu. Publish it. That page is your baseline.",
        ],
      },
      {
        heading: "JavaScript before any framework",
        paragraphs: [
          "Variables, functions, arrays, objects, DOM updates, and fetch are the minimum. Then learn closures and async/await so a loading state does not confuse you. This is the Advanced JavaScript territory, and it is why React bugs feel random when the language is weak.",
          "Rewrite your static page so a button filters a list. Do it in plain JavaScript. You will understand state later because you have already done it by hand.",
        ],
      },
      {
        heading: "Then one library: React or Angular",
        paragraphs: [
          "React is the default junior frontend path: components, props, state, hooks, and React Router, plus one API. Angular is the alternative when you want TypeScript, services, and reactive forms for larger teams.",
          "Do not learn both at once. Finish two interfaces in one of them. Infinitech teaches them as separate courses for that reason.",
        ],
      },
      {
        heading: "What good frontend portfolios show",
        paragraphs: [
          "Show the empty state, the error state, and the mobile layout. Name the components. Be ready to change a colour or a validation rule while someone watches.",
          "Accessibility basics help: a label on every input, and buttons that are buttons. Reviewers notice when a form can only be used with a mouse.",
        ],
      },
    ],
  },
  {
    slug: "backend-essentials",
    title: "Backend Essentials Every Developer Should Know",
    description:
      "APIs, databases, and authentication explained for people who have only built screens so far.",
    image: "/images/HomePage/fullStackBlogs.webp",
    category: "Backend",
    datePublished: "2026-04-02",
    sections: [
      {
        heading: "The backend is the part the browser asks for data",
        paragraphs: [
          "A frontend sends a request. A backend checks who the user is, reads or writes a database, and returns JSON. If you have only built screens with fake data, this is the missing half of a full stack interview.",
          "Node.js with Express is the path that stays in JavaScript. Python is the path if you already like that language and want scripts plus APIs. Pick one and build a real resource, such as students or tasks.",
        ],
      },
      {
        heading: "Design the API before you write the route",
        paragraphs: [
          "Write down the URLs, the method, and the JSON shape. GET /tasks returns a list. POST /tasks creates one and validates the title. DELETE removes one that belongs to the logged-in user. That sheet is what you defend in an interview.",
          "Return clear errors. A 400 for bad input and a 401 for a missing login tell the frontend what to show. A single 200 with an error message inside the body makes the client guess.",
        ],
      },
      {
        heading: "Store data on purpose",
        paragraphs: [
          "MongoDB is comfortable when documents match your JSON. MySQL is the better story when rows relate, such as a student who has many enrolments. Draw the fields before you code the query.",
          "Never store a raw password. Hash it. The Node.js course treats JWT and validation as part of the project, not as an optional chapter.",
        ],
      },
      {
        heading: "How to explain a backend project",
        paragraphs: [
          "Walk the interviewer through one request from the button click to the database row. Mention what you would add next: pagination, logging, or a backup. You do not need a microservice diagram.",
          "If you can deploy the API and read a log when it fails, you are ahead of most fresher backend CVs.",
        ],
      },
    ],
  },
  {
    slug: "projects-that-get-you-hired",
    title: "Building Projects That Get You Hired",
    description:
      "How to choose, finish, and present portfolio projects that a recruiter can understand in five minutes.",
    image: "/images/HomePage/job.webp",
    category: "Full Stack",
    datePublished: "2026-04-18",
    sections: [
      {
        heading: "A project is a decision you can defend",
        paragraphs: [
          "Hiring partners skim dozens of todo apps. They stop when the README says who the user is, what was hard, and what you cut. A smaller finished tool beats a clone of a famous product with broken links.",
          "Pick a problem from a job you have seen: a batch enquiry form, a placement tracker, or a design case study with research notes. Infinitech internships exist so this project is supervised, not invented the night before the interview.",
        ],
      },
      {
        heading: "Finish these four pieces",
        paragraphs: [
          "A README with setup steps. A repository with more than one commit. A deployed URL or, for design, a prototype link. Three screenshots of the happy path and one of an error.",
          "Write five lines on a tradeoff. For example, why you stored sessions in JWT, or why the UI uses a single column on mobile. That paragraph is often the whole interview.",
        ],
      },
      {
        heading: "Show the work the course already asks for",
        paragraphs: [
          "Python students should show an automation or API script. React and Angular students should show a multi-screen interface. Node students should show an authenticated API. UI/UX students should show a case study, not only a Dribbble-style frame.",
          "Use the certificate project as the portfolio piece. Do not hide it in a ZIP. Put it where the placement cell can send the link to a hiring partner.",
        ],
      },
      {
        heading: "Present it in this order",
        paragraphs: [
          "User, problem, demo, then code. Most candidates open the repository first and lose the interviewer. Spend two minutes in the product, then jump to the file they ask about.",
          "If you get stuck, say what you would check. That answer is more convincing than silence followed by a memorised definition.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
