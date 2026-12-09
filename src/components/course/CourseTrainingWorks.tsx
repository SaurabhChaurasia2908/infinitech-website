"use client";

import { useEffect, useState } from "react";
import { useVisibleInterval } from "@/components/motion/useVisibleInterval";
import type { CoursePageContent } from "./types";

function lineColor(index: number, active: number) {
  if (index < active) return "#F8BD05";
  if (index === active)
    return "linear-gradient(180deg, #F8BD05 0%, #4E5D74 100%)";
  return "#4E5D74";
}

export default function CourseTrainingWorks({
  training,
}: {
  training: CoursePageContent["training"];
}) {
  const steps = training.steps;
  const [active, setActive] = useState(0);
  const [motionOk, setMotionOk] = useState(true);
  const sectionRef = useVisibleInterval(
    () => setActive((current) => (current + 1) % steps.length),
    3000,
    motionOk,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setMotionOk(false);
      setActive(Math.min(1, steps.length - 1));
    }
  }, [steps.length]);

  return (
    <section ref={sectionRef} className="training-works training-works-home">
      <div className="training-works-inner">
        <div className="grid w-full items-start gap-10 lg:grid-cols-[minmax(530px,0.9fr)_1.1fr] lg:gap-14">
          <div>
            <h2 className="training-title">
              <span className="block">How Our Training Works -</span>
              <span className="block">
                From{" "}
                <span className="training-title-accent">Beginner</span>
                <span className="training-title-to"> to </span>
                <span className="training-title-accent">Job Ready</span>
              </span>
            </h2>
            <p className="training-copy mt-5 max-w-[520px]">
              {training.subtitle}
            </p>
          </div>

          <ol className="flex w-full flex-col gap-4">
            {steps.map((step, index) => {
              const reached = index <= active;
              return (
                <li
                  key={step.title}
                  className="relative flex items-center gap-5"
                >
                  <div className="relative flex w-3 shrink-0 justify-center self-stretch">
                    {index < steps.length - 1 ? (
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
