"use client";

import { useEffect, useState } from "react";
import { useVisibleInterval } from "@/components/motion/useVisibleInterval";

const STEPS = [
  {
    title: "Learn Fundamentals",
    body: "Strong programming foundations built with guidance from expert trainers.",
  },
  {
    title: "Build Real Projects",
    body: "Develop real-world applications that go into your portfolio and GitHub profile.",
  },
  {
    title: "Internship Experience",
    body: "Gain practical exposure through a guided internship with real teams and real workflows.",
  },
  {
    title: "Get Placed",
    body: "Mock interviews, resume preparation, and direct referrals to our hiring partners.",
  },
];

function lineColor(index: number, active: number) {
  if (index < active) return "#F8BD05";
  if (index === active)
    return "linear-gradient(180deg, #F8BD05 0%, #4E5D74 100%)";
  return "#4E5D74";
}

export default function TrainingWorks() {
  const [active, setActive] = useState(0);
  const [motionOk, setMotionOk] = useState(true);
  const sectionRef = useVisibleInterval(
    () => setActive((current) => (current + 1) % STEPS.length),
    3000,
    motionOk,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setMotionOk(false);
      setActive(1);
    }
  }, []);

  return (
    <section ref={sectionRef} id="training" className="training-works training-works-home">
      <div className="training-works-inner">
        <div className="grid w-full items-start gap-10 lg:grid-cols-[minmax(530px,0.9fr)_1.1fr] lg:gap-14">
          <div>
            <h2 className="training-title">
              <span className="block">How Our Training Works -</span>
              <span className="block">
                From <span className="training-title-accent">Zero</span>
                <span className="training-title-to"> to </span>
                Hired
              </span>
            </h2>
            <p className="training-copy mt-5 max-w-[520px]">
              Four clear stages: learn the fundamentals, ship portfolio
              projects, complete your internship, then interview with our
              placement cell.
            </p>
          </div>

          <ol className="flex w-full flex-col gap-4">
            {STEPS.map((step, index) => {
              const reached = index <= active;
              return (
                <li
                  key={step.title}
                  className="relative flex items-center gap-5"
                >
                  <div className="relative flex w-3 shrink-0 justify-center self-stretch">
                    {index < STEPS.length - 1 ? (
                      <span
                        aria-hidden
                        className="absolute top-1/2 h-[calc(100%+16px)] w-[2px]"
                        style={{ background: lineColor(index, active) }}
                      />
                    ) : null}
                    <span
                      className={`relative z-10 my-auto h-3 w-3 rounded-full transition-colors duration-500 ${
                        reached ? "bg-[#F8BD05]" : "bg-[#6D7C93]"
                      }`}
                    />
                  </div>
                  <article
                    className={`training-step-card flex-1 ${
                      index === active ? "is-current" : ""
                    }`}
                  >
                    <h3
                      className={
                        reached
                          ? "training-step-title"
                          : "training-step-title-idle"
                      }
                    >
                      {step.title}
                    </h3>
                    <p className="training-step-body">{step.body}</p>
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
