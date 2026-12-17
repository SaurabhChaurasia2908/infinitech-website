"use client";

import type { ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type SkillItem = {
  label: string;
  icon: string;
};

type SkillRow = {
  title: string;
  tone: "blue" | "green" | "purple" | "yellow" | "pink" | "cyan";
  icon: ReactNode;
  skills: SkillItem[];
};

function BackendIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z"
        strokeWidth="1.5"
        stroke="#155DFC"
      />
      <path
        d="M21.011 14.0968C21.5329 13.9561 21.7939 13.8857 21.8969 13.7511C22 13.6166 22 13.4001 22 12.9672V11.0335C22 10.6006 22 10.3841 21.8969 10.2496C21.7938 10.115 21.5329 10.0446 21.011 9.90389C19.0606 9.3779 17.8399 7.33882 18.3433 5.40118C18.4817 4.8683 18.5509 4.60187 18.4848 4.4456C18.4187 4.28933 18.2291 4.18165 17.8497 3.96627L16.125 2.98704C15.7528 2.7757 15.5667 2.67003 15.3997 2.69253C15.2326 2.71503 15.0442 2.90304 14.6672 3.27904C13.208 4.73479 10.7936 4.73473 9.33434 3.27895C8.95743 2.90294 8.76898 2.71494 8.60193 2.69243C8.43489 2.66993 8.24877 2.7756 7.87653 2.98694L6.15184 3.96618C5.77253 4.18154 5.58287 4.28922 5.51678 4.44546C5.45068 4.60171 5.51987 4.86818 5.65825 5.40111C6.16137 7.33881 4.93972 9.37794 2.98902 9.90391C2.46712 10.0446 2.20617 10.115 2.10308 10.2495C2 10.3841 2 10.6006 2 11.0335V12.9672C2 13.4001 2 13.6166 2.10308 13.7511C2.20615 13.8857 2.46711 13.9561 2.98902 14.0968C4.9394 14.6228 6.16008 16.6619 5.65672 18.5995C5.51829 19.1324 5.44907 19.3988 5.51516 19.5551C5.58126 19.7114 5.77092 19.8191 6.15025 20.0344L7.87495 21.0137C8.24721 21.225 8.43334 21.3307 8.6004 21.3082C8.76746 21.2857 8.95588 21.0976 9.33271 20.7216C10.7927 19.2647 13.2088 19.2646 14.6689 20.7215C15.0457 21.0976 15.2341 21.2856 15.4012 21.3081C15.5682 21.3306 15.7544 21.2249 16.1266 21.0136L17.8513 20.0343C18.2307 19.819 18.4204 19.7113 18.4864 19.555C18.5525 19.3987 18.4833 19.1323 18.3448 18.5994C17.8412 16.6619 19.0609 14.6229 21.011 14.0968Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#155DFC"
      />
    </svg>
  );
}

function FrontendIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16 13.5V17.5C16 18.9142 16 19.6213 16.4393 20.0607C16.8787 20.5 17.5858 20.5 19 20.5C20.4142 20.5 21.1213 20.5 21.5606 20.0607C22 19.6213 22 18.9142 22 17.5V13.5C22 12.0858 22 11.3787 21.5606 10.9394C21.1213 10.5 20.4142 10.5 19 10.5C17.5858 10.5 16.8787 10.5 16.4393 10.9394C16 11.3787 16 12.0858 16 13.5Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#00A63E"
      />
      <path
        d="M3.99976 16.501V8.50098C3.99976 6.14396 3.99976 4.96544 4.73242 4.23321C5.46509 3.50098 6.6443 3.50098 9.00271 3.50098H16.0069C18.3653 3.50098 19.5445 3.50098 20.2772 4.23321C20.8345 4.79018 20.9678 5.60535 20.9998 7.00098"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#00A63E"
      />
      <path
        d="M12.9998 20.501H2.51555C2.13261 20.501 1.88355 20.1098 2.05481 19.7774L3.99976 16.501H12.9998"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#00A63E"
      />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 5C20 6.65685 16.4183 8 12 8C7.58172 8 4 6.65685 4 5C4 3.34315 7.58172 2 12 2C16.4183 2 20 3.34315 20 5Z"
        strokeWidth="1.5"
        stroke="#9810FA"
      />
      <path
        d="M7 10.842C7.60158 11.0229 8.27434 11.1718 9 11.282"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#9810FA"
      />
      <path
        d="M20 12C20 13.6569 16.4183 15 12 15C7.58172 15 4 13.6569 4 12"
        strokeWidth="1.5"
        stroke="#9810FA"
      />
      <path
        d="M7 17.842C7.60158 18.0229 8.27434 18.1718 9 18.282"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#9810FA"
      />
      <path
        d="M20 5V19C20 20.6569 16.4183 22 12 22C7.58172 22 4 20.6569 4 19V5"
        strokeWidth="1.5"
        stroke="#9810FA"
      />
    </svg>
  );
}

function CmsIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8.5 3.70802C8.19377 3.57422 7.85555 3.5 7.5 3.5C6.11929 3.5 5 4.61929 5 6C5 6.8178 5.39267 7.54389 5.99976 8"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F8BD05"
      />
      <path
        d="M3.37524 16.5008C2.61585 16.5008 2.00024 15.8596 2.00024 15.0685C2.00024 13.4593 3.66668 11.85 6.50024 11.541"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F8BD05"
      />
      <path
        d="M15.4998 3.70802C15.806 3.57423 16.1442 3.5 16.4998 3.5C17.8805 3.5 18.9998 4.61929 18.9998 6C18.9998 6.8178 18.6071 7.54389 18 8"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F8BD05"
      />
      <path
        d="M20.625 16.4989C21.3844 16.4989 22 15.8576 22 15.0666C22 13.4574 20.3336 11.8482 17.5002 11.5391"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F8BD05"
      />
      <path
        d="M15 8.5C15 10.1569 13.6569 11.5 12 11.5C10.3431 11.5 9 10.1569 9 8.5C9 6.84315 10.3431 5.5 12 5.5C13.6569 5.5 15 6.84315 15 8.5Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F8BD05"
      />
      <path
        d="M12 14.5C8.25 14.5 6 16.6429 6 18.7857C6 19.7325 6.67157 20.5 7.5 20.5H16.5C17.3284 20.5 18 19.7325 18 18.7857C18 16.6429 15.75 14.5 12 14.5Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F8BD05"
      />
    </svg>
  );
}

function ToolsIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 19C3 18.535 3 18.3025 3.05111 18.1118C3.18981 17.5941 3.59413 17.1898 4.11177 17.0511C4.30252 17 4.53501 17 5 17H8C8.46499 17 8.69748 17 8.88823 17.0511C9.40587 17.1898 9.81019 17.5941 9.94889 18.1118C10 18.3025 10 18.535 10 19C10 19.465 10 19.6975 9.94889 19.8882C9.81019 20.4059 9.40587 20.8102 8.88823 20.9489C8.69748 21 8.46499 21 8 21H5C4.53501 21 4.30252 21 4.11177 20.9489C3.59413 20.8102 3.18981 20.4059 3.05111 19.8882C3 19.6975 3 19.465 3 19Z"
        strokeWidth="1.5"
        stroke="#F2184F"
      />
      <path
        d="M14 5C14 4.53501 14 4.30252 14.0511 4.11177C14.1898 3.59413 14.5941 3.18981 15.1118 3.05111C15.3025 3 15.535 3 16 3H19C19.465 3 19.6975 3 19.8882 3.05111C20.4059 3.18981 20.8102 3.59413 20.9489 4.11177C21 4.30252 21 4.53501 21 5C21 5.46499 21 5.69748 20.9489 5.88823C20.8102 6.40587 20.4059 6.81019 19.8882 6.94889C19.6975 7 19.465 7 19 7H16C15.535 7 15.3025 7 15.1118 6.94889C14.5941 6.81019 14.1898 6.40587 14.0511 5.88823C14 5.69748 14 5.46499 14 5Z"
        strokeWidth="1.5"
        stroke="#F2184F"
      />
      <path
        d="M9 12H8.5C6.567 12 5 10.433 5 8.5C5 6.567 6.56687 5 8.49987 5H14"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F2184F"
      />
      <path
        d="M10 19H15.5C17.433 19 19 17.433 19 15.5C19 13.567 17.4336 12 15.5006 12H15"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F2184F"
      />
      <path
        d="M10.6325 10.467C11.277 9.82235 11.5993 9.50001 11.9998 9.5C12.4003 9.49999 12.7226 9.82229 13.3672 10.4669L13.5332 10.6329C14.1777 11.2774 14.5 11.5997 14.5 12.0002C14.5 12.4007 14.1777 12.723 13.5331 13.3675L13.3673 13.5333C12.7227 14.1778 12.4005 14.5 12 14.5C11.5996 14.5 11.2773 14.1778 10.6328 13.5333L10.4669 13.3674C9.82231 12.7229 9.50003 12.4007 9.5 12.0002C9.49997 11.5997 9.82221 11.2774 10.4667 10.6329L10.6325 10.467Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        stroke="#F2184F"
      />
    </svg>
  );
}

function ModernIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.3541 3.64593C18.5085 1.8004 13.2722 4.04455 8.65837 8.65837C4.04455 13.2722 1.8004 18.5085 3.64593 20.3541C5.49146 22.1996 10.7278 19.9555 15.3416 15.3416C19.9555 10.7278 22.1996 5.49146 20.3541 3.64593Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#00B8DB"
      />
      <path
        d="M3.64593 3.64593C1.8004 5.49146 4.04455 10.7278 8.65837 15.3416C13.2722 19.9555 18.5085 22.1996 20.3541 20.3541C22.1996 18.5085 19.9555 13.2722 15.3416 8.65837C10.7278 4.04455 5.49146 1.8004 3.64593 3.64593Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#00B8DB"
      />
      <path
        d="M12.259 12H12.009M12.509 12C12.509 12.2761 12.2851 12.5 12.009 12.5C11.7328 12.5 11.509 12.2761 11.509 12C11.509 11.7239 11.7328 11.5 12.009 11.5C12.2851 11.5 12.509 11.7239 12.509 12Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#00B8DB"
      />
    </svg>
  );
}

const ROWS: SkillRow[] = [
  {
    title: "Frontend Development",
    tone: "green",
    icon: <FrontendIcon />,
    skills: [
      { label: "HTML", icon: "/images/Aboutus/stack/html5.svg" },
      { label: "CSS", icon: "/images/Aboutus/stack/css3.svg" },
      { label: "JavaScript", icon: "/images/Aboutus/stack/javascript.svg" },
      { label: "React", icon: "/images/HomePage/stack/react.svg" },
      { label: "Angular", icon: "/images/Aboutus/stack/javascript.svg" },
      { label: "Responsive Web Design", icon: "/images/Aboutus/stack/responsive.svg" },
    ],
  },
  {
    title: "Backend Development",
    tone: "blue",
    icon: <BackendIcon />,
    skills: [
      { label: "Python", icon: "/images/HomePage/stack/python.svg" },
      { label: "Node.js", icon: "/images/HomePage/stack/nodejs.svg" },
      { label: "Express", icon: "/images/Aboutus/stack/rest-api.svg" },
      { label: "REST APIs", icon: "/images/Aboutus/stack/rest-api.svg" },
      { label: "JWT Auth", icon: "/images/Aboutus/stack/auth.svg" },
    ],
  },
  {
    title: "Cloud & Data",
    tone: "purple",
    icon: <DatabaseIcon />,
    skills: [
      { label: "AWS Cloud", icon: "/images/Aboutus/stack/hosting.svg" },
      { label: "EC2 & S3", icon: "/images/Aboutus/stack/deployment.svg" },
      { label: "MongoDB", icon: "/images/Aboutus/stack/mysql.svg" },
      { label: "Database Design", icon: "/images/Aboutus/stack/database-design.svg" },
    ],
  },
  {
    title: "UI/UX Design",
    tone: "yellow",
    icon: <CmsIcon />,
    skills: [
      { label: "Figma", icon: "/images/Aboutus/stack/uiux.svg" },
      { label: "Wireframes", icon: "/images/Aboutus/stack/responsive.svg" },
      { label: "Prototyping", icon: "/images/HomePage/stack/apis.svg" },
      { label: "UI Systems", icon: "/images/Aboutus/stack/cms.svg" },
    ],
  },
  {
    title: "Developer Tools & Workflows",
    tone: "pink",
    icon: <ToolsIcon />,
    skills: [
      { label: "Git & GitHub", icon: "/images/Aboutus/stack/git.svg" },
      { label: "Deployment Basics", icon: "/images/Aboutus/stack/deployment.svg" },
      { label: "Debugging Techniques", icon: "/images/Aboutus/stack/debug.svg" },
      { label: "Version Control", icon: "/images/Aboutus/stack/version-control.svg" },
    ],
  },
  {
    title: "Career-Ready Skills",
    tone: "cyan",
    icon: <ModernIcon />,
    skills: [
      { label: "Full Stack Projects", icon: "/images/Aboutus/stack/fullstack.svg" },
      { label: "Automation", icon: "/images/HomePage/stack/automation.svg" },
      { label: "Portfolio Building", icon: "/images/Aboutus/stack/cms.svg" },
      { label: "Interview Prep", icon: "/images/Aboutus/stack/ai.svg" },
    ],
  },
];

export default function AboutTechSkills() {
  return (
    <section className="tech-skills-section page-gutter">
      <div className="tech-skills-heading">
        <h2 className="tech-skills-title">
          <span className="tech-skills-title-accent">Technologies</span> &amp;{" "}
          <span className="tech-skills-title-accent">Skills</span> You Learn
        </h2>
        <p className="tech-skills-subtitle">
          Build a strong technical foundation with modern tools, frameworks, and
          practical development skills.
        </p>
      </div>

      <div className="w-full md:hidden">
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={14}
          loop
          grabCursor
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="!pb-10"
        >
          {ROWS.map((row) => (
            <SwiperSlide key={row.title}>
              <div
                className={`tech-skills-row tech-skills-row-${row.tone} !justify-start min-h-[210px]`}
              >
                <div className="tech-skills-row-meta">
                  <span className="tech-skills-row-icon">{row.icon}</span>
                  <span className="tech-skills-row-title">{row.title}</span>
                </div>
                <ul className="tech-skills-pills !content-start !flex-none">
                  {row.skills.map((skill) => (
                    <li key={skill.label} className="tech-skills-pill">
                      <img
                        src={skill.icon}
                        alt={`${skill.label} icon`}
                        width={18}
                        height={18}
                        className="tech-skills-pill-icon"
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                      />
                      <span>{skill.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <ul className="tech-skills-list !hidden md:!flex">
        {ROWS.map((row) => (
          <li key={row.title} className={`tech-skills-row tech-skills-row-${row.tone}`}>
            <div className="tech-skills-row-meta">
              <span className="tech-skills-row-icon">{row.icon}</span>
              <span className="tech-skills-row-title">{row.title}</span>
            </div>
            <ul className="tech-skills-pills">
              {row.skills.map((skill) => (
                <li key={skill.label} className="tech-skills-pill">
                  <img
                    src={skill.icon}
                    alt={`${skill.label} icon`}
                    width={18}
                    height={18}
                    className="tech-skills-pill-icon"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                  <span>{skill.label}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
