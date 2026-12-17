"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import type { CoursePageContent } from "./types";

function DurationClockIcon() {
  return (
    <span className="course-overview-duration-icon-box">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="course-overview-duration-icon"
      >
        <path
          d="M5.04798 8.60657L2.53784 8.45376C4.33712 3.70477 9.503 0.999917 14.5396 2.34474C19.904 3.77711 23.0904 9.26107 21.6565 14.5935C20.2227 19.926 14.7116 23.0876 9.3472 21.6553C5.36419 20.5917 2.58192 17.2946 2 13.4844"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#F8BD05"
        />
        <path
          d="M12 8V12L14 14"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#F8BD05"
        />
      </svg>
    </span>
  );
}

export default function CourseOverview({
  overview,
}: {
  overview: CoursePageContent["overview"];
}) {
  return (
    <section className="course-overview-section page-gutter">
      <div className="course-overview-layout">
        <div className="course-overview-copy">
          <h2 className="course-overview-title">
            Course{" "}
            <span className="course-overview-title-accent">Overview</span>
          </h2>
          <h3 className="course-overview-subtitle">{overview.subtitle}</h3>
          <p className="course-overview-body">{overview.body}</p>

          <div className="course-overview-duration">
            <p className="course-overview-duration-label">Duration</p>
            <div className="course-overview-duration-row">
              <DurationClockIcon />
              <p className="course-overview-duration-text">
                <strong>{overview.durationStrong}</strong>
                <span>{overview.durationNote}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="course-overview-visual">
          <img
            src={overview.image}
            alt={overview.imageAlt}
            className="course-overview-image"
            width={560}
            height={480}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        </div>
      </div>

      <div className="course-overview-tools">
        <p className="course-overview-tools-label">Tools &amp; Technologies</p>
        <ul className="course-overview-tools-grid course-overview-tools-desktop">
          {overview.tools.map(({ label, iconSrc }) => (
            <li key={label} className="course-overview-tool-card">
              <span className="course-overview-tool-icon">
                <img
                  src={iconSrc}
                  alt={label}
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </span>
              <span className="course-overview-tool-name">{label}</span>
            </li>
          ))}
        </ul>

        <div className="course-overview-tools-mobile">
          <Swiper
            modules={[Autoplay, FreeMode]}
            slidesPerView="auto"
            spaceBetween={12}
            loop
            speed={3200}
            freeMode={{ enabled: true, momentum: true }}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            className="course-overview-tools-swiper"
          >
            {[...overview.tools, ...overview.tools].map(
              ({ label, iconSrc }, index) => (
                <SwiperSlide
                  key={`${label}-${index}`}
                  className="course-overview-tool-slide"
                >
                  <div className="course-overview-tool-card">
                    <span className="course-overview-tool-icon">
                      <img
                        src={iconSrc}
                        alt={label}
                        width={32}
                        height={32}
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                      />
                    </span>
                    <span className="course-overview-tool-name">{label}</span>
                  </div>
                </SwiperSlide>
              ),
            )}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
