"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import CompanyLink from "@/components/placement/companyLinks";

const PARTNERS = [
  { src: "/images/HomePage/tata.svg", alt: "TCS" },
  { src: "/images/HomePage/infosys.svg", alt: "Infosys" },
  { src: "/images/HomePage/wipro.svg", alt: "Wipro" },
  { src: "/images/HomePage/capgemini.svg", alt: "Capgemini" },
  { src: "/images/HomePage/tecjMahendra.svg", alt: "Tech Mahindra" },
  { src: "/images/HomePage/congnizent.svg", alt: "Cognizant" },
];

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

export default function AboutPlacements() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="about-placements-section page-gutter">
      <h2 className="about-placements-title">
        Our Students Get Placed In Top{" "}
        <span className="about-placements-title-accent">Companies</span>
      </h2>

      <div className="about-placements-swiper-wrap">
        <div className="about-placements-swiper-nav">
          <button
            type="button"
            className="about-placements-arrow"
            aria-label="Previous companies"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            type="button"
            className="about-placements-arrow"
            aria-label="Next companies"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <ArrowIcon direction="right" />
          </button>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          className="about-placements-swiper"
          spaceBetween={14}
          slidesPerView={1}
          loop
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          breakpoints={{
            480: {
              slidesPerView: 2,
              spaceBetween: 14,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
        >
          {PARTNERS.map((partner) => (
            <SwiperSlide key={partner.alt}>
              <CompanyLink
                company={partner.alt}
                className="about-placements-card"
              >
                <img
                  src={partner.src}
                  alt={partner.alt}
                  className="about-placements-logo" decoding="async" fetchPriority="low" loading="lazy" />
              </CompanyLink>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
