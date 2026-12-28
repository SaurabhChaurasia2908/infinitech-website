export type PlacedStudentItem = {
  name: string;
  role: string;
  image: string;
  linkedin: string;
  companyLogo?: string;
  companyName: string;
  /** Link for the company button. Falls back to companyLinks.tsx when empty. */
  companyLink?: string;
};

/** Fill in name, role, companyName, companyLink and linkedin for each student. */
export const PLACED_STUDENTS: PlacedStudentItem[] = [
  {
    image: "/images/Placement/placement1.webp",
    name: "Karan Rawat",
    role: "Associate Developer",
    companyName: "Accenture",
    companyLink: "",
    linkedin: "https://www.linkedin.com/in/karan-rawat-2075b120b/",
    companyLogo: "/images/Placement/accenture.svg",
  },
  {
    image: "/images/Placement/placement2.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement3.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement4.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement5.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement6.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement7.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement8.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement9.webp",
    name: "Vivek Chigure",
    role: "Full Stack Developer",
    companyName: "Vernost",
    companyLink: "",
    linkedin: "https://www.linkedin.com/in/vivek-chigure-2322b8227/",
  },
  {
    image: "/images/Placement/placement10.webp",
    name: "Saad Khan",
    role: "Full Stack Developer",
    companyName: "Vernost",
    companyLink: "",
    linkedin: "https://www.linkedin.com/in/saad-khan-75936620b/",
  },
  {
    image: "/images/Placement/placement11.webp",
    name: "Ratan Elligati",
    role: "Front End Developer",
    companyName: "Fiveonline",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement12.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement13.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement14.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement15.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement16.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement17.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement18.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement19.webp",
    name: "Saurabh Chaurasia",
    role: "Web Developer",
    companyName: "Cloudesign",
    companyLink: "",
    linkedin: "",
    companyLogo: "/images/HomePage/cloudesignlogo.svg",
  },
  {
    image: "/images/Placement/placement20.webp",
    name: "Digish Shivdikar",
    role: "Web Designer",
    companyName: "SRM Designs",
    companyLink: "",
    linkedin: "https://www.linkedin.com/in/digish-shivdikar-aba659380/",
  },
  {
    image: "/images/Placement/placement21.webp",
    name: "Dhammashila Gaikwad",
    role: "Associate Developer",
    companyName: "Property Big Book",
    companyLink: "",
    linkedin: "https://www.linkedin.com/in/dhammashila-gaikwad-20250324a/",
  },
  {
    image: "/images/Placement/placement22.webp",
    name: "Sushant Jadhav",
    role: "React Developer",
    companyName: "DMACQ",
    companyLink: "",
    linkedin: "https://www.linkedin.com/in/sushant-jadhav-265873301/",
  },
  {
    image: "/images/Placement/placement23.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement24.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement25.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
  {
    image: "/images/Placement/placement26.webp",
    name: "",
    role: "",
    companyName: "",
    companyLink: "",
    linkedin: "",
  },
];

/** Placement image numbers (1-26) shown on each course page. */
const COURSE_PLACEMENTS: Record<string, number[]> = {
  fullstack: [9, 2, 3, 4],
  mern: [10, 5, 6, 7],
  mean: [1, 8, 12, 13],
  python: [11, 14, 15, 16],
  react: [22, 17, 18, 23],
  angular: [21, 24, 25, 26],
  advjs: [19, 4, 7, 13],
  aws: [20, 3, 6, 16],
  node: [2, 12, 17, 24],
  ux: [14, 8, 18, 25],
};

export function getCoursePlacements(slug: string): PlacedStudentItem[] {
  const numbers = COURSE_PLACEMENTS[slug] ?? [1, 2, 3, 4];
  return numbers.map((n) => PLACED_STUDENTS[n - 1]);
}

export function placedStudentName(item: PlacedStudentItem) {
  return item.name || "Infinitech Student";
}

export function placedStudentRole(item: PlacedStudentItem) {
  return item.role || "Placed Student";
}
