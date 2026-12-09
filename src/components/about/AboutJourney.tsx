"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useVisibleInterval } from "@/components/motion/useVisibleInterval";

const MILESTONES = [
  {
    year: "2010",
    title: "Started Our Journey",
    description:
      "Started as a specialized PHP and web development training institute in Mumbai with a vision to provide practical coding education.",
  },
  {
    year: "2012",
    title: "Expanded Our Curriculum",
    description:
      "Expanded curriculum to include CMS platforms, MySQL, JavaScript, and advanced backend development.",
  },
  {
    year: "2013",
    title: "Introduced Real-World Learning",
    description:
      "Introduced live project-based learning and placement assistance programs.",
  },
  {
    year: "2016",
    title: "Scaled Across Centres",
    description:
      "Expanded training centres and strengthened industry partnerships to help more students become job-ready.",
  },
  {
    year: "2019",
    title: "Career Mentorship Focus",
    description:
      "Built structured mentorship, interview preparation, and portfolio reviews into every programme.",
  },
  {
    year: "2023",
    title: "Modern Stack & AI Skills",
    description:
      "Added modern full-stack tracks and AI-assisted coding foundations to keep learners industry-aligned.",
  },
];

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={direction === "left" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M5 12H19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getVisibleCount(width: number) {
  if (width < 768) return 1;
  if (width < 1024) return 2;
  return 3;
}

export default function AboutJourney() {
  const [active, setActive] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [paused, setPaused] = useState(false);
  const [motionOk, setMotionOk] = useState(true);

  const sectionRef = useVisibleInterval(
    () => setActive((current) => (current + 1) % MILESTONES.length),
    3500,
    motionOk && !paused,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) setMotionOk(false);
  }, []);

  useEffect(() => {
    const update = () => setVisibleCount(getVisibleCount(window.innerWidth));
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    setActive((current) =>
      Math.min(current, Math.max(0, MILESTONES.length - 1)),
    );
  }, [visibleCount]);

  const maxStart = Math.max(0, MILESTONES.length - visibleCount);
  const startIndex = Math.min(
    Math.max(0, active - visibleCount + 1),
    maxStart,
  );

  const canGoPrev = active > 0;
  const canGoNext = active < MILESTONES.length - 1;

  const goPrev = () => setActive((value) => Math.max(0, value - 1));
  const goNext = () =>
    setActive((value) => Math.min(MILESTONES.length - 1, value + 1));

  return (
    <section
      ref={sectionRef}
      className="journey-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="journey-inner">
        <div className="journey-header">
          <div className="journey-heading">
            <h2 className="journey-title">
              Our Journey of{" "}
              <span className="journey-title-accent">Empowering</span>
              <br />
              Developers
            </h2>
            <p className="journey-subtitle">
              Our journey reflects continuous innovation, practical learning, and
              a commitment to building career-ready developers
            </p>
          </div>
        </div>

        <div
          className="journey-timeline"
          style={
            {
              ["--journey-visible"]: String(visibleCount),
              ["--journey-dots"]: String(MILESTONES.length),
            } as CSSProperties
          }
        >
          <button
            type="button"
            className="journey-nav"
            onClick={goPrev}
            disabled={!canGoPrev}
            aria-label="Previous milestone"
          >
            <ArrowIcon direction="left" />
          </button>

          <div
            className="journey-track"
            role="tablist"
            aria-label="Journey milestones"
          >
            <span className="journey-track-line" aria-hidden="true" />
            {MILESTONES.map((milestone, index) => {
              const isActive = index === active;
              const reached = index <= active;
              return (
                <button
                  key={`${milestone.year}-${milestone.title}-dot`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`journey-dot${reached ? " is-reached" : ""}${
                    isActive ? " is-active" : ""
                  }`}
                  onClick={() => setActive(index)}
                  aria-label={`Show ${milestone.year} milestone`}
                />
              );
            })}
          </div>

          <button
            type="button"
            className="journey-nav"
            onClick={goNext}
            disabled={!canGoNext}
            aria-label="Next milestone"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>

        <div className="journey-cards-viewport">
          <ul
            className={`journey-cards journey-cards-visible-${visibleCount}`}
            style={
              {
                ["--journey-visible"]: String(visibleCount),
                ["--journey-start"]: String(startIndex),
              } as CSSProperties
            }
          >
            {MILESTONES.map((milestone, index) => {
              const isActive = index === active;
              const reached = index <= active;
              return (
                <li
                  key={`${milestone.year}-${milestone.title}`}
                  className={`journey-item${reached ? " is-reached" : ""}${
                    isActive ? " is-active" : ""
                  }`}
                >
                  <button
                    type="button"
                    className={`journey-card-year${
                      isActive ? " is-active" : ""
                    }${reached ? " is-reached" : ""}`}
                    onClick={() => setActive(index)}
                    aria-pressed={isActive}
                    aria-label={`${milestone.year} milestone`}
                  >
                    {milestone.year}
                  </button>
                  <article className="journey-card">
                    <h3 className="journey-card-title">{milestone.title}</h3>
                    <p className="journey-card-body">{milestone.description}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
