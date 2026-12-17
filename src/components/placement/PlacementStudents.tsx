"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const YEARS = [2026, 2025, 2024, 2023] as const;
const PAGE_SIZE = 8;

type Student = {
  id: string;
  name: string;
  role: string;
  image: string;
  linkedin: string;
  companyName: string;
  companyLogo?: string;
  year: number;
};

const BASE_STUDENTS: Omit<Student, "id" | "year">[] = [
  {
    name: "Karan Rawat",
    role: "Associate Developer",
    image: "/images/Placement/karan.webp",
    linkedin: "#",
    companyName: "Accenture",
    companyLogo: "/images/Placement/accenture.svg",
  },
  {
    name: "Vivek Chigure",
    role: "Full Stack Developer",
    image: "/images/Placement/vivek.webp",
    linkedin: "#",
    companyName: "Vernost",
  },
  {
    name: "Saad Khan",
    role: "Full Stack Developer",
    image: "/images/Placement/saad.webp",
    linkedin: "#",
    companyName: "Vernost",
  },
  {
    name: "Ratan Elligati",
    role: "Front End Developer",
    image: "/images/Placement/ratan.webp",
    linkedin: "#",
    companyName: "Fiveonline",
  },
  {
    name: "Sushant Jadhav",
    role: "React Developer",
    image: "/images/Placement/sushant.webp",
    linkedin: "#",
    companyName: "DMACQ",
  },
  {
    name: "Dhammashila Gaikwad",
    role: "Associate Developer",
    image: "/images/Placement/dhammashila.webp",
    linkedin: "#",
    companyName: "Property Big Book",
  },
  {
    name: "Digish Shivdikar",
    role: "Web Designer",
    image: "/images/Placement/digish.webp",
    linkedin: "#",
    companyName: "SRM Designs",
  },
  {
    name: "Saurabh Chaurasia",
    role: "Web Developer",
    image: "/images/Placement/saurabh.webp",
    linkedin: "#",
    companyName: "Cloudesign",
    companyLogo: "/images/HomePage/cloudesignlogo.svg",
  },
];

const STUDENTS: Student[] = YEARS.flatMap((year) =>
  Array.from({ length: 5 }, (_, pageIndex) =>
    BASE_STUDENTS.map((student, studentIndex) => ({
      id: `${student.name.toLowerCase().replace(/\s+/g, "-")}-${year}-${pageIndex}-${studentIndex}`,
      name: student.name,
      role: student.role,
      image: student.image,
      linkedin: student.linkedin,
      companyName: student.companyName,
      companyLogo: student.companyLogo,
      year,
    })),
  ).flat(),
);

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="placement-student-linkedin-icon"
    >
      <path
        d="M4.5 9.5H4C3.05719 9.5 2.58579 9.5 2.29289 9.79289C2 10.0858 2 10.5572 2 11.5V20C2 20.9428 2 21.4142 2.29289 21.7071C2.58579 22 3.05719 22 4 22H4.5C5.44281 22 5.91421 22 6.20711 21.7071C6.5 21.4142 6.5 20.9428 6.5 20V11.5C6.5 10.5572 6.5 10.0858 6.20711 9.79289C5.91421 9.5 5.44281 9.5 4.5 9.5Z"
        strokeWidth="1.5"
        stroke="#2D3B58"
      />
      <path
        d="M6.5 4.25C6.5 5.49264 5.49264 6.5 4.25 6.5C3.00736 6.5 2 5.49264 2 4.25C2 3.00736 3.00736 2 4.25 2C5.49264 2 6.5 3.00736 6.5 4.25Z"
        strokeWidth="1.5"
        stroke="#2D3B58"
      />
      <path
        d="M12.326 9.5H11.5C10.5572 9.5 10.0858 9.5 9.79289 9.79289C9.5 10.0858 9.5 10.5572 9.5 11.5V20C9.5 20.9428 9.5 21.4142 9.79289 21.7071C10.0858 22 10.5572 22 11.5 22H12C12.9428 22 13.4142 22 13.7071 21.7071C14 21.4142 14 20.9428 14 20L14.0001 16.5001C14.0001 14.8433 14.5281 13.5001 16.0879 13.5001C16.8677 13.5001 17.5 14.1717 17.5 15.0001V19.5001C17.5 20.4429 17.5 20.9143 17.7929 21.2072C18.0857 21.5001 18.5572 21.5001 19.5 21.5001H19.9987C20.9413 21.5001 21.4126 21.5001 21.7055 21.2073C21.9984 20.9145 21.9985 20.4432 21.9987 19.5006L22.0001 14.0002C22.0001 11.515 19.6364 9.50024 17.2968 9.50024C15.9649 9.50024 14.7767 10.1531 14.0001 11.174C14 10.5439 14 10.2289 13.8632 9.995C13.7765 9.84686 13.6531 9.72353 13.505 9.63687C13.2711 9.5 12.9561 9.5 12.326 9.5Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        stroke="#2D3B58"
      />
    </svg>
  );
}

function StudentCard({
  student,
  heading = true,
}: {
  student: Student;
  /** Desktop grid uses real headings; looped slider clones must not. */
  heading?: boolean;
}) {
  const NameTag = heading ? "h3" : "p";

  return (
    <article className="placement-student-card">
      <div className="placement-student-image-wrap">
        <img
          src={student.image}
          alt={heading ? student.name : ""}
          className="placement-student-image"
          width={260}
          height={229}
          decoding="async"
          fetchPriority="low"
          loading="lazy"
        />
      </div>

      <div className="placement-student-meta">
        <div className="placement-student-copy">
          <NameTag className="placement-student-name">{student.name}</NameTag>
          <p className="placement-student-role">{student.role}</p>
        </div>
        <a
          href={student.linkedin}
          className="placement-student-linkedin"
          aria-label={heading ? `${student.name} on LinkedIn` : undefined}
          tabIndex={heading ? undefined : -1}
          target="_blank"
          rel="noreferrer"
        >
          <LinkedInIcon />
        </a>
      </div>

      <div className="placement-student-company">
        <span className="placement-student-company-name">
          @ {student.companyName}
        </span>
      </div>
    </article>
  );
}

function markSwiperDuplicates(swiper: SwiperInstance) {
  swiper.slides.forEach((slide) => {
    const isDuplicate = slide.classList.contains("swiper-slide-duplicate");
    slide.setAttribute("aria-hidden", isDuplicate ? "true" : "false");
    if (isDuplicate) {
      slide.setAttribute("inert", "");
    } else {
      slide.removeAttribute("inert");
    }
  });
}

export default function PlacementStudents() {
  const [year, setYear] = useState<(typeof YEARS)[number]>(2026);
  const [page, setPage] = useState(1);
  const swiperRef = useRef<SwiperInstance | null>(null);

  const filtered = useMemo(
    () => STUDENTS.filter((student) => student.year === year),
    [year],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const selectYear = (nextYear: (typeof YEARS)[number]) => {
    setYear(nextYear);
    setPage(1);
  };

  useEffect(() => {
    if (swiperRef.current) {
      markSwiperDuplicates(swiperRef.current);
    }
  }, [year, filtered.length]);

  return (
    <section className="placement-students-section page-gutter">
      <div className="placement-students-header">
        <h2 className="placement-students-title">
          Our Students at{" "}
          <span className="placement-students-title-accent">
            Leading Companies
          </span>
        </h2>
        <p className="placement-students-subtitle">
          Join graduates from Python, React, Angular, Node.js, AWS, and UI/UX
          tracks who are building careers across today&apos;s IT industry.
        </p>
      </div>

      <div
        className="placement-students-filters"
        role="tablist"
        aria-label="Filter by year"
      >
        {YEARS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={year === item}
            className={`placement-students-filter${year === item ? " is-active" : ""}`}
            onClick={() => selectYear(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="placement-students-grid placement-students-grid-desktop">
        {pageItems.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>

      <div className="placement-students-swiper-wrap">
        <Swiper
          key={year}
          modules={[Autoplay, Pagination]}
          className="placement-students-swiper"
          spaceBetween={16}
          slidesPerView={2}
          slidesPerGroup={2}
          loop={filtered.length > 4}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            markSwiperDuplicates(swiper);
          }}
          onSlideChange={markSwiperDuplicates}
          onUpdate={markSwiperDuplicates}
          breakpoints={{
            0: {
              slidesPerView: 2,
              slidesPerGroup: 2,
              spaceBetween: 10,
            },
            640: {
              slidesPerView: 2,
              slidesPerGroup: 2,
              spaceBetween: 14,
            },
            900: {
              slidesPerView: 3,
              slidesPerGroup: 3,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 4,
              slidesPerGroup: 4,
              spaceBetween: 20,
            },
          }}
        >
          {filtered.slice(0, 16).map((student) => (
            <SwiperSlide key={student.id}>
              <StudentCard student={student} heading={false} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="placement-students-pagination" aria-label="Pagination">
        <button
          type="button"
          className="placement-students-page-nav"
          disabled={currentPage <= 1}
          onClick={() => setPage((value) => Math.max(1, value - 1))}
        >
          Back
        </button>

        <div className="placement-students-pages">
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1;
            return (
              <button
                key={pageNumber}
                type="button"
                className={`placement-students-page${
                  pageNumber === currentPage ? " is-active" : ""
                }`}
                onClick={() => setPage(pageNumber)}
                aria-current={pageNumber === currentPage ? "page" : undefined}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="placement-students-page-nav"
          disabled={currentPage >= totalPages}
          onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
        >
          Next
        </button>
      </div>
    </section>
  );
}
