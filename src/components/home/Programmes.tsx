"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

const PERKS = [
  "Live Projects",
  "100% Internship",
  "GitHub Portfolio",
  "Placement Support",
];

const COURSES = [
  {
    title: "Master Modern Web Development with React JS Training",
    image: "/images/HomePage/react_homepage.webp",
    href: "/courses/react/",
    tags: [
      { label: "TypeScript", icon: "/images/HomePage/stack/javascript.svg" },
      { label: "HTML", icon: "/images/HomePage/stack/html.svg" },
      { label: "CSS", icon: "/images/HomePage/stack/css.svg" },
      { label: "JavaScript", icon: "/images/HomePage/stack/javascript.svg" },
      { label: "Redux", icon: "/images/HomePage/stack/react.svg" },
      { label: "Tailwind CSS", icon: "/images/HomePage/stack/css.svg" },
    ],
  },
  {
    title: "Master Python Programming & Automation",
    image: "/images/HomePage/python.webp",
    href: "/courses/python/",
    tags: [
      { label: "Python", icon: "/images/HomePage/stack/python.svg" },
      { label: "Django", icon: "/images/HomePage/stack/django.svg" },
      { label: "APIs", icon: "/images/HomePage/stack/apis.svg" },
      { label: "Automation", icon: "/images/HomePage/stack/automation.svg" },
    ],
  },
  {
    title: "Master Backend Development with Node.js and MongoDB",
    image: "/images/HomePage/node_homepage.webp",
    href: "/courses/node/",
    tags: [
      { label: "Express.js", icon: "/images/HomePage/stack/nodejs.svg" },
      { label: "JavaScript", icon: "/images/HomePage/stack/javascript.svg" },
      { label: "REST APIs", icon: "/images/Aboutus/stack/rest-api.svg" },
      { label: "API Integration", icon: "/images/HomePage/stack/apis.svg" },
      { label: "Docker", icon: "/images/Aboutus/stack/deployment.svg" },
    ],
  },
  {
    title: "Master Modern Web Development: Advanced JavaScript",
    image: "/images/HomePage/js_homepage.webp",
    href: "/courses/advjs/",
    tags: [
      {
        label: "JavaScript (ES6+)",
        icon: "/images/HomePage/stack/javascript.svg",
      },
      { label: "TypeScript", icon: "/images/HomePage/stack/javascript.svg" },
      { label: "DOM Manipulation", icon: "/images/HomePage/stack/html.svg" },
      { label: "Async/Await", icon: "/images/HomePage/stack/apis.svg" },
    ],
  },
  {
    title: "Master Responsive Web Design: HTML5, CSS3, & Bootstrap",
    image: "/images/HomePage/ux_homepage.webp",
    href: "/courses/ux/",
    tags: [
      { label: "HTML", icon: "/images/HomePage/stack/html.svg" },
      { label: "CSS", icon: "/images/HomePage/stack/css.svg" },
      { label: "Bootstrap", icon: "/images/Aboutus/stack/bootstrap.svg" },
      {
        label: "Responsive Web Design",
        icon: "/images/Aboutus/stack/responsive.svg",
      },
      { label: "Flexbox", icon: "/images/HomePage/stack/css.svg" },
    ],
  },
  {
    title: "Master AWS Cloud & DevOps: Architecting the Future of IT",
    image: "/images/HomePage/aws_homepage.webp",
    href: "/courses/aws/",
    tags: [
      { label: "AWS", icon: "/images/Aboutus/stack/hosting.svg" },
      { label: "Terraform", icon: "/images/Aboutus/stack/deployment.svg" },
      { label: "Ansible", icon: "/images/HomePage/stack/automation.svg" },
      { label: "Jenkins", icon: "/images/Aboutus/stack/debug.svg" },
      { label: "Docker", icon: "/images/Aboutus/stack/deployment.svg" },
      { label: "Kubernetes", icon: "/images/HomePage/stack/microservices.svg" },
    ],
  },
  {
    title: "Master Modern Web Development: Angular 7",
    image: "/images/HomePage/angular7_homepage.webp",
    href: "/courses/angular/",
    tags: [
      { label: "TypeScript", icon: "/images/HomePage/stack/javascript.svg" },
      { label: "RxJS", icon: "/images/HomePage/stack/apis.svg" },
      { label: "NgRx", icon: "/images/HomePage/stack/react.svg" },
      { label: "Components", icon: "/images/HomePage/stack/html.svg" },
      { label: "Routing", icon: "/images/Aboutus/stack/rest-api.svg" },
      { label: "Forms", icon: "/images/HomePage/stack/css.svg" },
    ],
  },
];

function TickIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="programme-tick"
    >
      <path
        d="M17 3.33782C15.5291 2.48697 13.8214 2 12 2C6.4771 2 1.99995 6.47715 1.99995 12C1.99995 17.5228 6.4771 22 12 22C17.5228 22 22 17.5228 22 12C22 11.3151 21.9311 10.6462 21.8 10"
        stroke="#F2184F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M7.99995 12.5C7.99995 12.5 9.49995 12.5 11.5 16C11.5 16 17.0588 6.83333 22 5"
        stroke="#F2184F"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Programmes() {
  const swiperRef = useRef<SwiperType | null>(null);

  const slidePrev = () => swiperRef.current?.slidePrev();
  const slideNext = () => swiperRef.current?.slideNext();

  return (
    <section id="courses" className="page-gutter section-pad bg-[#FFFDFB]">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="programmes-title">
            Industry-Focused{" "}
            <span className="hire-title-accent">IT Programmes</span>
          </h2>
          <p className="mt-3 max-w-[560px] text-[15px] leading-6 text-[#7A828C]">
            The problem isn&apos;t lack of effort. It&apos;s hidden friction in
            how the brain learns, stores, and recalls
          </p>
        </div>
        <div className="hidden shrink-0 gap-3 sm:flex">
          <button
            type="button"
            className="programme-arrow"
            aria-label="Previous courses"
            onClick={slidePrev}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="programme-arrow"
            aria-label="Next courses"
            onClick={slideNext}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-8">
        <Swiper
          modules={[Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={1}
          spaceBetween={20}
          loop
          speed={650}
          grabCursor
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 20 },
            1280: { slidesPerView: 3, spaceBetween: 20 },
          }}
          className="!pb-2"
        >
          {COURSES.map((course) => (
            <SwiperSlide key={course.title} className="!h-auto">
              <article className="flex h-full flex-col rounded-[20px] border border-[#EEF0F4] bg-white p-3 shadow-[0_10px_30px_rgba(28,28,28,0.05)]">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-[190px] w-full rounded-2xl object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                  <h3 className="poppinsFont line-clamp-2 min-h-[52px] text-[17px] font-semibold leading-[26px] text-[#1C2430]">
                    {course.title}
                  </h3>
                  <div className="mt-3 flex max-h-[64px] min-h-[64px] flex-wrap content-start gap-2 overflow-hidden">
                    {course.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#3A4350]"
                      >
                        <img
                          src={tag.icon}
                          alt=""
                          aria-hidden="true"
                          className="h-3.5 w-3.5 object-contain"
                        />
                        {tag.label}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-[13px] text-[#3A4350]">
                    {PERKS.map((perk) => (
                      <span
                        key={perk}
                        className="inline-flex items-center gap-1.5"
                      >
                        <TickIcon />
                        {perk}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto w-full pt-8">
                    <a href={course.href} className="explore-btn w-full">
                      View Course
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="mt-6 flex justify-center gap-3 sm:hidden">
        <button
          type="button"
          className="programme-arrow"
          aria-label="Previous courses"
          onClick={slidePrev}
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="programme-arrow"
          aria-label="Next courses"
          onClick={slideNext}
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
