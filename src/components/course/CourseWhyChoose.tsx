"use client";

import { useState } from "react";
import {
  ArrowRight,
  Award,
  Briefcase,
  FolderKanban,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { CoursePageContent, CourseWhyIcon } from "./types";

const WHY_ICONS: Record<CourseWhyIcon, LucideIcon> = {
  award: Award,
  projects: FolderKanban,
  briefcase: Briefcase,
  sparkles: Sparkles,
};

export default function CourseWhyChoose({
  why,
}: {
  why: CoursePageContent["why"];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id={why.sectionId} className="page-gutter bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[820px] text-center">
        <h2 className="hire-title">
          Why Choose <span className="hire-title-accent">Infinitech</span> for
          the Course?
        </h2>
        <p className="why-subtitle mt-3">{why.subtitle}</p>
      </div>

      <div className="why-section-layout">
        <div className="why-card-list">
          {why.points.map((point, index) => {
            const Icon = WHY_ICONS[point.icon];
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
                    <Icon className="why-card-icon-svg" strokeWidth={1.75} />
                  </span>
                  <h3 className="why-card-title">{point.title}</h3>
                </div>
                <div className="why-card-details">
                  <div className="why-card-details-inner">
                    <p className="why-card-body">{point.body}</p>
                    <a href="/contact/" className="why-card-cta">
                      Get My Free Course Guide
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
          <img
            src={why.image}
            alt={why.imageAlt}
            className="why-visual-image"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        </div>
      </div>
    </section>
  );
}
