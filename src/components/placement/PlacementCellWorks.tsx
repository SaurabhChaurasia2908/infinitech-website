"use client";

import { useEffect, useState } from "react";
import { useVisibleInterval } from "@/components/motion/useVisibleInterval";

const STAGES = [
  {
    stage: "Stage 1",
    title: "Resume & LinkedIn Building",
    body: "Personalised resume reviews and a developer-grade LinkedIn profile.",
  },
  {
    stage: "Stage 2",
    title: "Technical Preparation",
    body: "Technical mock interviews with detailed feedback and reviews.",
  },
  {
    stage: "Stage 3",
    title: "Mock Interviews",
    body: "HR & Technical mock interviews in depth.",
  },
  {
    stage: "Stage 4",
    title: "Hiring Assistance",
    body: "Exclusive off-campus hiring with our partner companies and From Alumni.",
  },
];

function lineColor(index: number, active: number) {
  if (index < active) return "#F8BD05";
  if (index === active)
    return "linear-gradient(180deg, #F8BD05 0%, #4E5D74 100%)";
  return "#4E5D74";
}

export default function PlacementCellWorks() {
  const [active, setActive] = useState(0);
  const [motionOk, setMotionOk] = useState(true);
  const sectionRef = useVisibleInterval(
    () => setActive((current) => (current + 1) % STAGES.length),
    3000,
    motionOk,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setMotionOk(false);
      setActive(STAGES.length - 1);
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="placement-cell"
      className="training-works placement-cell-works"
    >
      <div className="training-works-inner">
        <div className="placement-cell-layout">
          <div className="placement-cell-copy">
            <h2 className="placement-cell-title">
              How Our{" "}
              <span className="placement-cell-title-accent">
                Placement Cell Works
              </span>
            </h2>
            <p className="placement-cell-subtitle">
              From completed projects and internship work to mock interviews and
              hiring-partner referrals—support that fits every Infinitech track.
            </p>
          </div>

          <ol className="placement-cell-steps">
            {STAGES.map((item, index) => {
              const isCurrent = index === active;
              const reached = index <= active;
              return (
                <li
                  key={item.title}
                  className={`placement-cell-step${isCurrent ? " is-current" : ""}`}
                >
                  <div className="placement-cell-rail">
                    {index < STAGES.length - 1 ? (
                      <span
                        aria-hidden
                        className="placement-cell-line"
                        style={{ background: lineColor(index, active) }}
                      />
                    ) : null}
                    <span
                      className={`placement-cell-dot${reached ? " is-reached" : ""}`}
                    />
                  </div>
                  <span
                    className={`placement-cell-stage${
                      reached ? " is-reached" : ""
                    }`}
                  >
                    {item.stage}
                  </span>
                  <article
                    className={`placement-cell-card${
                      isCurrent ? " is-current" : ""
                    }`}
                  >
                    <h3
                      className={`placement-cell-card-title${
                        reached ? " is-reached" : ""
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="placement-cell-card-body">{item.body}</p>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
