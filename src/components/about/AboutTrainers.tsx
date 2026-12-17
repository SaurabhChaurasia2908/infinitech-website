"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const STACK = [
  { label: "HTML", icon: "/images/HomePage/stack/html.svg" },
  { label: "CSS", icon: "/images/HomePage/stack/css.svg" },
  { label: "JavaScript", icon: "/images/HomePage/stack/javascript.svg" },
  { label: "Node.js", icon: "/images/HomePage/stack/nodejs.svg" },
  { label: "React", icon: "/images/HomePage/stack/react.svg" },
];

const TRAINERS = [
  {
    name: "Rahul Sharma",
    role: "Senior Full Stack Trainer",
    experience: "18+ Years",
    image: "/images/Aboutus/rahul.webp",
  },
  {
    name: "Priya Mehta",
    role: "Senior Front-End Development Trainer",
    experience: "12+ Years",
    image: "/images/Aboutus/priya.webp",
  },
  {
    name: "Amit Verma",
    role: "Senior Back-End Development Trainer",
    experience: "15+ Years",
    image: "/images/Aboutus/amit.webp",
  },
];

function BriefcaseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="trainer-card-exp-icon"
    >
      <path
        d="M8 7V6C8 4.34315 9.34315 3 11 3H13C14.6569 3 16 4.34315 16 6V7"
        stroke="#F2184F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M3 10C3 8.11438 3 7.17157 3.58579 6.58579C4.17157 6 5.11438 6 7 6H17C18.8856 6 19.8284 6 20.4142 6.58579C21 7.17157 21 8.11438 21 10V16C21 17.8856 21 18.8284 20.4142 19.4142C19.8284 20 18.8856 20 17 20H7C5.11438 20 4.17157 20 3.58579 19.4142C3 18.8284 3 17.8856 3 16V10Z"
        stroke="#F2184F"
        strokeWidth="1.5"
      />
      <path
        d="M3 12H21"
        stroke="#F2184F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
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

export default function AboutTrainers() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="trainers-section page-gutter">
      <div className="trainers-heading">
        <h2 className="trainers-title">
          Learn From{" "}
          <span className="trainers-title-accent">Experienced</span> Industry
          Professionals
        </h2>
        <p className="trainers-subtitle">
          Our trainers bring practical industry knowledge, development
          experience, and mentorship-driven teaching approaches that help
          students understand not just coding syntax, but how real software
          systems are built.
        </p>
      </div>

      <div className="trainers-swiper-wrap">
        <div className="trainers-swiper-nav">
          <button
            type="button"
            className="trainers-swiper-arrow"
            aria-label="Previous trainer"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            type="button"
            className="trainers-swiper-arrow"
            aria-label="Next trainer"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <ArrowIcon direction="right" />
          </button>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          className="trainers-swiper"
          spaceBetween={16}
          slidesPerView={1}
          pagination={{ clickable: true }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          breakpoints={{
            640: {
              slidesPerView: 1.15,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
        >
          {TRAINERS.map((trainer) => (
            <SwiperSlide key={trainer.name}>
              <article className="trainer-card">
                <div className="trainer-card-media">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="trainer-card-photo" decoding="async" fetchPriority="low" loading="lazy" />
                </div>

                <div className="trainer-card-body">
                  <div className="trainer-card-top">
                    <h3 className="trainer-card-name">{trainer.name}</h3>
                    <span className="trainer-card-exp">
                      <BriefcaseIcon />
                      {trainer.experience}
                    </span>
                  </div>

                  <div className="trainer-card-meta">
                    <span className="trainer-card-label">Designation</span>
                    <p className="trainer-card-role">{trainer.role}</p>
                  </div>

                  <div className="trainer-card-meta">
                    <span className="trainer-card-label">Expertise Areas</span>
                    <ul className="trainer-card-stack">
                      {STACK.map((item) => (
                        <li
                          key={`${trainer.name}-${item.label}`}
                          className="trainer-stack-item"
                        >
                          <img src={item.icon} alt={`${item.label} icon`} decoding="async" fetchPriority="low" loading="lazy" />
                          <span>{item.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
