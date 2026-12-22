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
    linkedin: "https://www.linkedin.com/in/karan-rawat-2075b120b/",
    companyLogo: "/images/Placement/accenture.svg",
    companyName: "Accenture",
  },
  {
    name: "Vivek Chigure",
    role: "Full Stack Developer",
    image: "/images/Placement/vivek.webp",
    linkedin: "https://www.linkedin.com/in/vivek-chigure-2322b8227/",
    companyName: "Vernost",
  },
  {
    name: "Saad Khan",
    role: "Full Stack Developer",
    image: "/images/Placement/saad.webp",
    linkedin: "https://www.linkedin.com/in/saad-khan-75936620b/",
    companyName: "Vernost",
  },
  {
    name: "Saurabh Chaurasiya",
    role: "Web Developer",
    image: "/images/Placement/saurabh.webp",
    linkedin: "",
    companyLogo: "/images/HomePage/cloudesignlogo.svg",
    companyName: "Cloudesign",
  },
];
