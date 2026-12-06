export type PlacedStudentItem = {
  name: string;
  role: string;
  image: string;
  linkedin: string;
  companyLogo?: string;
  companyName: string;
};

export const LATEST_PLACED_STUDENTS: PlacedStudentItem[] = [
  {
    name: "Karan Rawat",
    role: "Associate Developer",
    image: "/images/Placement/karan.webp",
    linkedin: "#",
    companyLogo: "/images/Placement/accenture.svg",
    companyName: "Accenture",
  },
  {
    name: "Vivek Chigure",
    role: "Full Stack Developer",
    image: "/images/Placement/vivek.webp",
    linkedin: "#",
    companyName: "Vernost",
  },
  {
    name: "Saad Khan",
    role: "Full Stack Developer",
    image: "/images/Placement/saad.webp",
    linkedin: "#",
    companyName: "Vernost",
  },
  {
    name: "Saurabh Chaurasiya",
    role: "Web Developer",
    image: "/images/Placement/saurabh.webp",
    linkedin: "#",
    companyLogo: "/images/HomePage/cloudesignlogo.svg",
    companyName: "Cloudesign",
  },
];
