import type { CoursePageContent } from "../types";

export const pythonCourse: CoursePageContent = {
  slug: "python",
  meta: {
    title: "Python Programming Course",
    description:
      "Master Python from fundamentals to advanced automation with Infinitech Training Institute. Practical, project-based learning for beginners and professionals.",
    keywords:
      "Python course, Python training Mumbai, Python programming, Infinitech Python",
  },
  hero: {
    titleBefore: "Master",
    titleAccent: "Python Programming:",
    titleAfter: "From Fundamentals to Advanced Automation",
    copy: "Build strong programming fundamentals and real-world development skills with our Python Training Course at Infinitech Training Institute. Designed for beginners and professionals, this course focuses on practical learning, hands-on implementation, and industry-relevant use cases.",
    image: "/images/Course/python/python-banner.webp",
    imageAlt: "Python programming logo with coding and automation icons",
  },
  overview: {
    subtitle: "Professional Python Certification Program",
    body: "Master Python from the ground up with hands-on projects, automation, APIs, and real-world applications. Build industry-ready skills through practical learning and earn a professional certification to accelerate your career.",
    durationStrong: "35 Hours",
    durationNote: " (Flexible weekend/weekday batches)",
    image: "/images/Course/python/overview.webp",
    imageAlt: "Laptop showing Python IDE and programming tools",
    tools: [
      { label: "Python 3.x", iconSrc: "/images/HomePage/stack/python.svg" },
      { label: "IDLE", iconSrc: "/images/HomePage/stack/python.svg" },
      { label: "PIP", iconSrc: "/images/HomePage/stack/python.svg" },
      { label: "Openpyxl", iconSrc: "/images/HomePage/stack/python.svg" },
      { label: "Python-Docx", iconSrc: "/images/HomePage/stack/python.svg" },
      { label: "Smtplib", iconSrc: "/images/HomePage/stack/python.svg" },
    ],
  },
  curriculum: {
    title: "Course Curriculum",
    subtitle: "Build a Strong Foundation in Python Through Hands-on Learning",
    modules: [
      {
        title: "Python Installation,Fundamentals with Syntax",
        topics: [
          "Python Installation , Python Idle & Set path in Environment variable.",
          "Test Python Version.",
          "Python First Code using print() Function.",
          "Python For Web Development.",
        ],
      },
      {
        title: "Python Comments, Control Structure and Loops",
        topics: [
          "Python Multiline Comment , Single Line Comment.",
          "Python With If.",
          "Python With if and else.",
          "Python with Nested if.",
          "Python with shorthand if (i.e. Ternary operator).",
          "Python if with pass statement.",
          "Use of While Loop In Python.",
          "Use of break in While Loop.",
          "Use of continue in While Loop.",
        ],
      },
      {
        title: "Python Operators",
        topics: [
          "Boolean Operators in Python ( > , < ,==,===).",
          "Evaluate Boolean , bool() as a Function.",
          "Arithmetic Operator.",
          "Comparison Operator.",
          "Logical Operator.",
          "Exponential Operator.",
          "Python Identity Operator.",
          "Python Membership Operator.",
          "Python In Operator.",
          "Python Not In Operator.",
        ],
      },
      {
        title: "Python Lists, Tuples, Set, Dictionary",
        topics: [
          "Create, access and update lists and tuples.",
          "Set operations and unique collections.",
          "Dictionary keys, values and nested data.",
          "Common collection methods used in projects.",
        ],
      },
      {
        title: "Python Function",
        topics: [
          "Function Creation in Python.",
          "Calling Function in Python.",
          "Empty Function in Python.",
          "Function with Arguments.",
          "Function with Control Structure.",
          "Use of List , Tuple , set & Dictionary in Function.",
          "Python anonymous or lambda function.", 
          "Need of lambda function.",
          "Function With return Keyword.",
          "Lambda Function with map , filter and reduce.",
        ],
      },
      {
        title: "Python File Handling",
        topics: [
          "Use of mode in File handling , ‘r’ mode , ‘w’ mode , ‘a’ mode ,’x’ modes.",
          "open() function to read file.",
          "read() function to access all data.",
          "read() file using characters.",
          "readline().",
          "Read file using for loop.",
          "close() file.",
          "write() function for append data.",
          "Create file using ‘x’ mode & ‘w’ mode.",
          "Delete file using OS module.",
          "remove() & rmdir() function.",
        ],
      },
      {
        title: "Python Class, Objects & Inheritance",
        topics: [
          "Class creation in Python.",
          "Empty class in Python.",
          "Inheritance and method overriding.",
          "Python with Methods.",
          "Creating Object of class.",
          "Access Methods from the class.",
          "Use of __init__() method in class.",
          "Properties in class.",
          "Access of properties in class.",
          "Self keyword.",
          "Access properties and methods in class using self keyword.",
          "Delete object using del keyword.",
          "Create child class from parent class.",
          "Method overriding using super() function.",
        ],
      },
      {
        title: "Python Type Casting, Numbers & Data Types",
        topics: [
          "Check data type using type() function.",
          "Str , int , float , boolean , list , tuple , set , dict.",
          "Convert data type from list to tuple , int to float.",
          "Types of number in python.",
          "int() , float() , str() function.",
        ],
      },
      {
        title: "Python Custom Module,Math & Date Module",
        topics: [
          "Creating Custom Module in Python.",
          "Use of module in py file using import keyword.",
          "Import datetime module.",
          "Use now() method.",
          "Set custom datetime.",
          "Access year , month , date , hour , minute ,second using format.",
          "Import math module.",
          "min(), max(), pow(), abs(), sqrt(), ceil(), pow(), factorial(), fsum(), fmod(), isfinite(),isnan(), prod() functions.",
        ],
      },
      {
        title: "Python RegExp, Try Except",
        topics: [
          "Try and except.",
          "Usage of try & except.",
          "Except with specific error.",
          "Finally keyword.",
          "re module.",
          "search() method in regular expression.",
          "findall() method in regular expression.",
          "split() method in regular expression.",
          "sub() method in regular expression.",
          "match() method in regular expression.",
          "Email id , password validation with input() function.",
          "Name , mobile validation from user input().",
          "Pan Card number validation.",
          "Date of birth validation.",
          "Special characters in regular expression.",
        ],
      },
      {
        title: "Python String Formatting",
        topics: [
          "String format().",
          "String Format() Multiple Values.",
          "String Format() With Index.",
          "String Format() With Named Index.",
        ],
      },
      {
        title: "Python Variable Scope",
        topics: [
          "Local Scope.",
          "Variable with local scope in Function.",
          "Global Scope.",
          "Global Keyword.",
        ],
      },
      {
        title: "Python PIP",
        topics: [
          "What is PIP.",
          "Check PIP is Installed or Not.",
          "Download Package Using PIP.",
          "List Package using PIP.",
        ],
      },
      {
        title: "Python With Excel",
        topics: [
          "Usage of openpyxl.",
          "Read an Excel File in Python.",
          "Read Multiple cells.",
          "Reading through Rows and Columns in Excel with openpyxl.",
          "Read from Multiple Cells Using the Cell Name.",
          "Python Write Excel FileAppend data in excel using Python.",
          "Append data in excel using Python.",
          "Arithmetic Operation on Spreadsheet.",
        ],
      },
      {
        title: "Python With Doc",
        topics: [
          "Usage of python-docx.",
          "Adding a Paragraph & Heading.",
          "Python Paragraph with Multi Style.",
          "Python with Tables in Doc.",
          "Image Integration in Doc.",
          "Save Document.",
        ],
      },
      {
        title: "Python With Email Integration",
        topics: [
          "Smtplib library.",
          "Multipart for file attachment.",
          "Sending mail.",
          "Checking an error.",
        ],
      },
      {
        title: "Python With Api Call",
        topics: [
          "Request library.",
          "Methods with get , post , put and delete.",
          "Handling errors with api call.",
          "JSON Handling.",
        ],
      },
    ],
    highlights: [
      {
        title: "Python Programming Fundamentals",
        body: "Learn Python syntax, OOP, functions, collections and file handling.",
        icon: "book",
      },
      {
        title: "Automation with Python",
        body: "Automate Excel, Word documents and Email workflows.",
        icon: "automation",
      },
      {
        title: "APIs & Real-World Projects",
        body: "Build practical applications using REST APIs, JSON and Requests.",
        icon: "api",
      },
      {
        title: "Industry Certification",
        body: "Complete the course with hands-on projects and receive a professional Python certificate.",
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
      "A structured learning path from Python fundamentals to real-world projects and job readiness.",
    steps: [
      {
        title: "Learn Python Fundamentals",
        body: "Understand Python syntax, logic building, control flow, functions, and data structures.",
      },
      {
        title: "Practice With Assignments",
        body: "Strengthen every concept through coding exercises, quizzes, and practical assignments.",
      },
      {
        title: "Build Industry Projects",
        body: "Develop automation tools, API applications, and real-world business solutions.",
      },
      {
        title: "Prepare For Placement",
        body: "Get interview preparation, resume reviews, mock interviews, and career guidance.",
      },
    ],
  },
  enroll: {
    subtitle:
      "Join a diverse community of learners building real-world Python expertise for today's IT industry.",
    audiences: [
      {
        title: "Fresh Graduates",
        body: "Start your IT career with industry-ready skills and guaranteed internship.",
        image: "/images/HomePage/freshGraduates.webp",
        icon: "backpack",
      },
      {
        title: "IT Professionals",
        body: "Developers aiming to switch to Data Science, AI, or Backend roles.",
        image: "/images/HomePage/workingProfessionals.webp",
        icon: "briefcase",
      },
      {
        title: "Career Switchers",
        body: "Transition into tech from any background with our structured learning path.",
        image: "/images/HomePage/careerSwitchers.webp",
        icon: "switch",
      },
      {
        title: "Aspiring Engineers",
        body: "College students wanting to master automation and scripting.",
        image: "/images/HomePage/practicalLearners.webp",
        icon: "graduation",
      },
    ],
  },
  why: {
    sectionId: "why-python",
    subtitle:
      "Your success is our priority from your first line of code to your first job offer.",
    points: [
      {
        icon: "award",
        title: "Career-Centric Coaching & Certification",
        body: "Python mentors review your scripts line by line and sign off a certificate only after the automation and API projects run.",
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
        body: "Mocks focus on Python developer and automation interviews: explaining a script, an API call, and a bug you fixed.",
      },
      {
        icon: "sparkles",
        title: "Confidence Building",
        body: "You demo your Python project aloud, including what broke when the spreadsheet or email step failed.",
      },
    ],
    image: "/images/Course/python/certification.webp",
    imageAlt: "Python course certificate of completion with trophy",
  },
  footerCta: {
    titleBefore: "Ready to",
    titleAccent: "Code",
    titleAfter: "Your Future?",
    body: "Enroll in the Python Masterclass Today!",
    primaryLabel: "Enroll Now",
    image: "/images/Course/python/pythonFooter.webp",
    imageAlt: "Python masterclass — laptop with Python coding workspace",
  },
};
