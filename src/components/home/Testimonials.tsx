"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

const TESTIMONIALS = [
  {
    name: "Ishwar Singh",
    role: "Front-End Developer",
    quote:
      "The project-based training helped me build real confidence for interviews. I had a portfolio ready before I even started applying.",
    image: "/images/HomePage/student1.webp",
  },
  {
    name: "Priya Sharma",
    role: "Full Stack Developer",
    quote:
      "Live projects and mentorship made the biggest difference. I switched careers with real skills companies actually look for.",
    image: "/images/HomePage/student2.webp",
  },
  {
    name: "Rahul Mehta",
    role: "Software Engineer",
    quote:
      "The internship guarantee and interview prep gave me clarity. I landed a role within weeks of finishing the programme.",
    image: "/images/HomePage/student3.webp",
  },
];

function QuoteMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="testimonials-quote-mark"
    >
      <path
        d="M15.7111 7.59615C9.43564 11.6263 5.94934 16.3172 5.2522 21.6686C4.1669 29.9995 11.6171 34.0773 15.392 30.4134C19.1669 26.7496 16.9041 22.0992 14.1706 20.828C11.4372 19.5568 9.76565 19.9995 10.0572 18.3008C10.3488 16.6021 14.2376 11.8923 17.6541 9.69884C17.8808 9.50609 17.9671 9.13209 17.7488 8.84834C17.6052 8.66176 17.3236 8.2958 16.9041 7.75044C16.5371 7.27355 16.1856 7.2914 15.7111 7.59615Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#DEE2EA"
      />
      <path
        d="M32.233 7.59615C25.9575 11.6263 22.4712 16.3172 21.774 21.6686C20.6888 29.9995 28.139 34.0773 31.9139 30.4134C35.6888 26.7496 33.426 22.0992 30.6925 20.828C27.9591 19.5568 26.2875 19.9995 26.5791 18.3008C26.8707 16.6021 30.7595 11.8923 34.176 9.69884C34.4027 9.50609 34.489 9.13209 34.2706 8.84834C34.1271 8.66176 33.8455 8.2958 33.426 7.75044C33.059 7.27355 32.7075 7.2914 32.233 7.59615Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#DEE2EA"
      />
    </svg>
  );
}

function CloudesignMark() {
  return (
    <span className="testimonials-company" aria-label="Cloudesign">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="22"
        viewBox="0 0 93 38"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M70.0635 34.1267C71.0567 34.1268 71.8621 34.9323 71.8623 35.9255C71.8623 36.9189 71.0568 37.7242 70.0635 37.7244H22.4736C21.4802 37.7244 20.6748 36.919 20.6748 35.9255C20.675 34.9323 21.4803 34.1267 22.4736 34.1267H70.0635ZM15.3467 13.9011C16.1663 13.34 17.2864 13.5493 17.8477 14.3689C18.4085 15.1885 18.1984 16.3088 17.3789 16.8699L4.91992 25.3992L17.4199 34.4705C18.2233 35.0541 18.4017 36.1794 17.8184 36.9832C17.2349 37.7865 16.1104 37.9645 15.3066 37.3816L0.742188 26.8123C0.26916 26.4688 -0.00787552 25.9163 0 25.3318C0.00815162 24.7473 0.299991 24.2031 0.782227 23.8728L15.3467 13.9011ZM74.6895 14.3689C75.2507 13.5494 76.3708 13.34 77.1904 13.9011L91.7539 23.8728C92.2361 24.2031 92.528 24.7474 92.5361 25.3318C92.544 25.9162 92.2678 26.4688 91.7949 26.8123L77.2305 37.3816C76.4267 37.9649 75.3014 37.7866 74.7178 36.9832C74.1343 36.1792 74.3133 35.054 75.1172 34.4705L87.6152 25.3992L75.1572 16.8699C74.3377 16.3086 74.1284 15.1885 74.6895 14.3689ZM37.9717 0.000732422C42.1492 0.00084523 46.4 1.49832 49.6299 3.92358C51.4283 5.27405 52.9763 6.96992 53.9932 8.9187C54.3185 8.59732 54.6658 8.30061 55.0264 8.03101C56.8944 6.63438 59.3442 5.77319 61.7676 5.77319C66.7432 5.77348 70.3592 9.16785 71.7744 13.4978C72.0828 14.4419 71.568 15.4577 70.624 15.7664C69.6799 16.0749 68.6642 15.5591 68.3555 14.615C67.3178 11.4404 64.8712 9.37113 61.7676 9.37085C60.1512 9.37085 58.4515 9.96184 57.1807 10.9119C55.8972 11.8715 55.2676 13.0147 55.2676 14.0564V14.1638L55.2588 14.3474C55.1667 15.2542 54.4007 15.9623 53.4697 15.9626C52.4764 15.9626 51.6711 15.157 51.6709 14.1638V13.9626C51.6708 11.3492 50.1141 8.7863 47.4697 6.80054C44.8371 4.82368 41.3385 3.5985 37.9717 3.59839C31.24 3.59839 25.2306 8.54313 24.2725 14.114V14.1638C24.2722 15.157 23.4668 15.9625 22.4736 15.9626C21.4804 15.9626 20.675 15.157 20.6748 14.1638V13.9626C20.6748 13.869 20.6827 13.7749 20.6973 13.6824C21.8967 6.07696 29.6647 0.000732422 37.9717 0.000732422Z"
          fill="#DA3643"
        />
      </svg>
      <span>CLOUDESIGN</span>
    </span>
  );
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={direction === "left" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M18.5 12H5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const prev =
    TESTIMONIALS[(index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length];
  const next = TESTIMONIALS[(index + 1) % TESTIMONIALS.length];

  const goPrev = () => swiperRef.current?.slidePrev();
  const goNext = () => swiperRef.current?.slideNext();

  return (
    <section className="testimonials page-gutter">
      <div className="testimonials-inner">
        <div className="testimonials-heading">
          <h2 className="testimonials-title">
            Real <span className="testimonials-title-accent">Students.</span>{" "}
            Real <span className="testimonials-title-accent">Jobs.</span> Real{" "}
            <span className="testimonials-title-accent">Results.</span>
          </h2>
          <p className="testimonials-subtitle">
            The problem isn&apos;t lack of effort. It&apos;s hidden friction in
            how the brain learns, stores, and recalls
          </p>
        </div>

        <div className="testimonials-stage">
          <div className="testimonials-side testimonials-side-left">
            <button
              type="button"
              className="testimonials-arrow"
              onClick={goPrev}
              aria-label="Previous testimonial"
            >
              <ArrowIcon direction="left" />
            </button>
            <img
              src={prev.image}
              alt={prev.name}
              className="testimonials-side-photo cursor-pointer"
              onClick={goPrev}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="min-w-0 w-full overflow-hidden">
            <Swiper
              modules={[Autoplay]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => setIndex(swiper.realIndex)}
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
            >
              {TESTIMONIALS.map((item) => (
                <SwiperSlide key={item.name}>
                  <article className="testimonials-card">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="testimonials-card-photo"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="testimonials-card-body">
                      <div className="testimonials-quote-block">
                        <QuoteMark />
                        <p className="testimonials-quote">{item.quote}</p>
                      </div>
                      <div className="testimonials-meta">
                        <div>
                          <p className="testimonials-name">{item.name}</p>
                          <p className="testimonials-role">{item.role}</p>
                        </div>
                        <CloudesignMark />
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="testimonials-side testimonials-side-right">
            <img
              src={next.image}
              alt={next.name}
              className="testimonials-side-photo cursor-pointer"
              onClick={goNext}
              loading="lazy"
              decoding="async"
            />
            <button
              type="button"
              className="testimonials-arrow"
              onClick={goNext}
              aria-label="Next testimonial"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
