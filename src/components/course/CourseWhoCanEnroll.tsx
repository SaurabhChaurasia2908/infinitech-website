"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Backpack,
  Briefcase,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import type { CourseAudienceIcon, CoursePageContent } from "./types";

const AUDIENCE_ICONS: Record<CourseAudienceIcon, LucideIcon> = {
  backpack: Backpack,
  briefcase: Briefcase,
  switch: ArrowLeftRight,
  graduation: GraduationCap,
};

export default function CourseWhoCanEnroll({
  enroll,
}: {
  enroll: CoursePageContent["enroll"];
}) {
  const audiences = enroll.audiences;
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
      setActive(Math.max(0, Math.min(audiences.length - 1, index)));
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [isSwipeLayout, audiences.length]);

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
  const goNext = () =>
    scrollToIndex(Math.min(audiences.length - 1, active + 1));

  return (
    <section className="audience-section page-gutter">
      <div className="audience-heading">
        <h2 className="audience-title">
          Who Can <span className="hire-title-accent">Enroll</span> ?
        </h2>
        <p className="audience-subtitle">{enroll.subtitle}</p>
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
              disabled={active === audiences.length - 1}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        <div ref={trackRef} className="audience-grid">
          {audiences.map((item) => {
            const Icon = AUDIENCE_ICONS[item.icon];
            return (
              <article key={item.title} className="audience-card">
                <div className="audience-card-media">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="audience-card-image"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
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
          <div
            className="audience-dots"
            role="tablist"
            aria-label="Audience slides"
          >
            {audiences.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className={`audience-dot${active === index ? " is-active" : ""}`}
                aria-label={`Go to ${item.title}`}
                aria-selected={active === index}
                onClick={() => scrollToIndex(index)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
