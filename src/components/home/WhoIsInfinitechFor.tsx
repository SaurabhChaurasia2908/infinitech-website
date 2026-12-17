"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowLeftRight, ArrowRight, Backpack, BookOpen, Briefcase } from "lucide-react";

const AUDIENCES = [
  {
    title: "Fresh Graduates",
    body: "Start your IT career with industry-ready skills and guaranteed internship.",
    image: "/images/HomePage/freshGraduates.webp",
    icon: Backpack,
  },
  {
    title: "Career Switchers",
    body: "Transition into tech from any background with our structured learning path.",
    image: "/images/HomePage/careerSwitchers.webp",
    icon: ArrowLeftRight,
  },
  {
    title: "Working Professionals",
    body: "Upskill with flexible weekend batches without compromising your job.",
    image: "/images/HomePage/workingProfessionals.webp",
    icon: Briefcase,
  },
  {
    title: "Practical Learners",
    body: "Learn by doing with our hands-on, project-focused training methodology.",
    image: "/images/HomePage/practicalLearners.webp",
    icon: BookOpen,
  },
];

export default function WhoIsInfinitechFor() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [isSwipeLayout, setIsSwipeLayout] = useState(false);

  useEffect(() => {
    const updateLayout = () => setIsSwipeLayout(window.innerWidth < 1024);
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isSwipeLayout) return;

    const onScroll = () => {
      const card = track.querySelector(".audience-card") as HTMLElement | null;
      if (!card) return;
      const gap = 16;
      const index = Math.round(track.scrollLeft / (card.offsetWidth + gap));
      setActive(Math.max(0, Math.min(AUDIENCES.length - 1, index)));
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [isSwipeLayout]);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    const card = track?.querySelector(".audience-card") as HTMLElement | null;
    if (!track || !card) return;
    const gap = 16;
    track.scrollTo({
      left: index * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  const goPrev = () => scrollToIndex(Math.max(0, active - 1));
  const goNext = () => scrollToIndex(Math.min(AUDIENCES.length - 1, active + 1));

  return (
    <section className="audience-section page-gutter">
      <div className="audience-heading">
        <h2 className="audience-title">
          Who Is <span className="hire-title-accent">Infinitech</span> For?
        </h2>
        <p className="audience-subtitle">Perfect for anyone looking to build a career in IT</p>
      </div>

      <div className="audience-swiper">
        {isSwipeLayout ? (
          <div className="audience-swiper-nav">
            <button
              type="button"
              className="audience-arrow"
              onClick={goPrev}
              aria-label="Previous audience"
              disabled={active === 0}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="audience-arrow"
              onClick={goNext}
              aria-label="Next audience"
              disabled={active === AUDIENCES.length - 1}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        <div
          ref={trackRef}
          className="audience-grid"
          data-lenis-prevent
        >
          {AUDIENCES.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="audience-card">
                <div className="audience-card-media">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="audience-card-image"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="audience-card-icon">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                </div>
                <div className="audience-card-copy">
                  <h3 className="audience-card-title">{item.title}</h3>
                  <p className="audience-card-body">{item.body}</p>
                </div>
              </article>
            );
          })}
        </div>

        {isSwipeLayout ? (
          <div className="audience-dots" role="group" aria-label="Audience slides">
            {AUDIENCES.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className={`audience-dot${active === index ? " is-active" : ""}`}
                aria-label={`Go to ${item.title}`}
                aria-current={active === index ? "true" : undefined}
                onClick={() => scrollToIndex(index)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
