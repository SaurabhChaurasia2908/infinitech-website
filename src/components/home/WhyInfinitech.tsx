"use client";

import { useState } from "react";
import { ArrowRight, Briefcase } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";

function ShieldCheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371V7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 11.5C9 11.5 10.4079 11.7519 11 13.5C11 13.5 12.5 10.5 15 9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CodeLaptopIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 14.5V6.5C20 4.61438 20 3.67157 19.4142 3.08579C18.8284 2.5 17.8856 2.5 16 2.5H8C6.11438 2.5 5.17157 2.5 4.58579 3.08579C4 3.67157 4 4.61438 4 6.5V14.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.49762 15.5154L4.01953 14.5H19.9518L20.5023 15.5154C21.9452 18.177 22.3046 19.5077 21.7561 20.5039C21.2077 21.5 19.7536 21.5 16.8454 21.5H7.15462C4.24642 21.5 2.79231 21.5 2.24387 20.5039C1.69543 19.5077 2.05474 18.177 3.49762 15.5154Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 7L16.4199 7.79289L16.4202 7.79314C16.8067 8.12631 17 8.29294 17 8.5C17 8.70706 16.8067 8.87369 16.4202 9.20686L16.4199 9.20711L15.5 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 7L7.58009 7.79289L7.57999 7.79298C7.19334 8.12626 7 8.29291 7 8.5C7 8.7071 7.19335 8.87376 7.58006 9.20708L7.58009 9.20711L8.5 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 6L11 11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MentorshipIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M15 11C17.2091 11 19 9.20914 19 7C19 4.79086 17.2091 3 15 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 14H7C4.23858 14 2 16.2386 2 19C2 20.1046 2.89543 21 4 21H14C15.1046 21 16 20.1046 16 19C16 16.2386 13.7614 14 11 14Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M17 14C19.7614 14 22 16.2386 22 19C22 20.1046 21.1046 21 20 21H18.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const POINTS = [
  {
    icon: Briefcase,
    title: "Learn What Companies Actually Hire For",
    body: "Our curriculum is built around real company requirements, not outdated textbooks.",
    cta: "Get My Free Course Guide",
    accent: true,
  },
  {
    icon: ShieldCheckIcon,
    title: "100% Internship Guarantee",
    body: "Every student gets hands-on internship support so you graduate with real workplace experience.",
    cta: "Get My Free Course Guide",
    accent: false,
  },
  {
    icon: CodeLaptopIcon,
    title: "Live Project-Based Training",
    body: "Build portfolio-ready projects with mentors guiding you through real development workflows.",
    cta: "Get My Free Course Guide",
    accent: false,
  },
  {
    icon: MentorshipIcon,
    title: "Small Batch Mentorship",
    body: "Learn in focused batches with personal attention so no question or skill gap is left behind.",
    cta: "Get My Free Course Guide",
    accent: false,
  },
];

export default function WhyInfinitech() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="why" className="page-gutter bg-[#FFFDFB] py-12 sm:py-16">
      <div className="mx-auto max-w-[760px] text-center">
        <h2 className="hire-title">
          Why Students Choose{" "}
          <span className="hire-title-accent">Infinitech</span>
        </h2>
        <p className="why-subtitle mt-3">
          Hire-ready skills, a built-in internship, and mentors who stay with
          you until the offer letter.
        </p>
      </div>

      <div className="why-section-layout">
        <div className="why-card-list">
          {POINTS.map((point, index) => {
            const Icon = point.icon;
            const isOpen = activeIndex === index;
            return (
              <article
                key={point.title}
                className={`why-card cursor-pointer${isOpen ? " is-default-open" : ""}`}
                tabIndex={0}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveIndex(index);
                  }
                }}
              >
                <div className="why-card-head">
                  <span
                    className={`why-card-icon${isOpen ? " is-accent" : ""}`}
                  >
                    <Icon className="why-card-icon-svg" />
                  </span>
                  <h3 className="why-card-title">{point.title}</h3>
                </div>
                <div className="why-card-details">
                  <div className="why-card-details-inner">
                    <p className="why-card-body">{point.body}</p>
                    <a href="/contact/" className="why-card-cta">
                      {point.cta}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <svg
                  className="why-card-stroke"
                  xmlns="http://www.w3.org/2000/svg"
                  width="247"
                  height="4"
                  viewBox="0 0 247 4"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 2H245"
                    strokeWidth="4"
                    strokeLinecap="round"
                    stroke="#F8BD05"
                  />
                </svg>
              </article>
            );
          })}
        </div>

        <div className="why-visual">
          <SmartImage
            src="/images/HomePage/chooseInfinitectBanner.webp"
            alt="Infinitech mentors teaching students in a classroom"
            className="why-visual-image"
            sizes="(max-width: 768px) 92vw, 560px"
          />
        </div>
      </div>
    </section>
  );
}
