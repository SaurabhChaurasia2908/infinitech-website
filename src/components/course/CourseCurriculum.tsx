"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { validateEmail } from "@/app/(lib)/types";
import {
  LATEST_PLACED_STUDENTS,
  type PlacedStudentItem,
} from "@/components/placement/placedStudentsData";
import { SEO_CONFIG } from "@/lib/seo";
import type { CoursePageContent } from "./types";

const BATCH_OPTIONS = [
  { value: "weekday-morning", label: "Weekday Morning" },
  { value: "weekday-evening", label: "Weekday Evening" },
  { value: "weekend", label: "Weekend" },
] as const;

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="curriculum-placed-linkedin-svg"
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

function PlacedStudentSlide({ student }: { student: PlacedStudentItem }) {
  return (
    <div className="curriculum-placed-slide">
      <div className="curriculum-placed-photo-wrap">
        <img
          src={student.image}
          alt={student.name}
          className="curriculum-placed-photo"
          width={360}
          height={240}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
      </div>

      <div className="curriculum-placed-info">
        <div className="curriculum-placed-header">
          <div>
            <p className="curriculum-placed-name">{student.name}</p>
            <p className="curriculum-placed-role">{student.role}</p>
          </div>
          <a
            href={student.linkedin}
            className="curriculum-placed-linkedin"
            aria-label={`${student.name} on LinkedIn`}
            target="_blank"
            rel="noreferrer"
          >
            <LinkedInIcon />
          </a>
        </div>

        <div className="curriculum-placed-footer">
          <span className="curriculum-placed-at">Placed at</span>
          <span className="curriculum-placed-company-name">
            @ {student.companyName}
          </span>
        </div>
      </div>
    </div>
  );
}


function BookIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5.33333 3.00001C7.79379 2.99657 10.1685 3.88709 12 5.5V21C10.1685 19.3871 7.79379 18.4966 5.33333 18.5C3.77132 18.5 2.99032 18.5 2.64526 18.2792C2.4381 18.1466 2.35346 18.0619 2.22086 17.8547C2 17.5097 2 16.8941 2 15.6629V6.40322C2 4.97543 2 4.26154 2.54874 3.68286C3.09748 3.10418 3.65923 3.07432 4.78272 3.0146C4.965 3.00491 5.14858 3.00001 5.33333 3.00001Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#155DFC" />
      <path d="M18.6667 3.00001C16.2062 2.99657 13.8315 3.88709 12 5.5V21C13.8315 19.3871 16.2062 18.4966 18.6667 18.5C20.2287 18.5 21.0097 18.5 21.3547 18.2792C21.5619 18.1466 21.6465 18.0619 21.7791 17.8547C22 17.5097 22 16.8941 22 15.6629V6.40322C22 4.97543 22 4.26154 21.4513 3.68286C20.9025 3.10418 20.3408 3.07432 19.2173 3.0146C19.035 3.00491 18.8514 3.00001 18.6667 3.00001Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#155DFC" />
      <path d="M19 7.32566C18.8893 7.32211 18.7782 7.32032 18.6667 7.32032C18.1048 7.31954 17.5475 7.36537 17 7.45576M19 11.0067C18.8893 11.0032 18.7782 11.0014 18.6667 11.0014C17.401 10.9996 16.158 11.2344 15 11.6824M19 14.501C18.8893 14.4975 18.7782 14.4957 18.6667 14.4957C17.401 14.4939 16.158 14.7287 15 15.1767" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#155DFC" />
      <path d="M5 7.32566C5.11067 7.32211 5.22179 7.32032 5.33333 7.32032C5.89518 7.31954 6.45255 7.36537 7 7.45576M5 11.0067C5.11067 11.0032 5.22179 11.0014 5.33333 11.0014C6.599 10.9996 7.84198 11.2344 9 11.6824M5 14.501C5.11067 14.4975 5.22179 14.4957 5.33333 14.4957C6.599 14.4939 7.84198 14.7287 9 15.1767" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#155DFC" />
    </svg>
  );
}

function AutomationIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 5C15 6.65685 13.6569 8 12 8C10.3431 8 9 6.65685 9 5C9 3.34315 10.3431 2 12 2C13.6569 2 15 3.34315 15 5Z" strokeWidth="1.5" stroke="#00A63E" />
      <path d="M12 8V9M12 9C12 9.93188 12 10.3978 12.1776 10.7654C12.4144 11.2554 12.8687 11.6448 13.4404 11.8478C13.8692 12 14.4128 12 15.5 12H15.5C16.5872 12 17.1308 12 17.5596 12.1522C18.1313 12.3552 18.5856 12.7446 18.8224 13.2346C19 13.6022 19 14.0681 19 15V16M12 9C12 9.93188 12 10.3978 11.8224 10.7654C11.5856 11.2554 11.1313 11.6448 10.5596 11.8478C10.1308 12 9.5872 12 8.50001 12H8.5H8.49999C7.4128 12 6.8692 12 6.44041 12.1522C5.86867 12.3552 5.41443 12.7446 5.17761 13.2346C5 13.6022 5 14.0681 5 15V16" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#00A63E" />
      <path d="M8 19C8 20.6569 6.65685 22 5 22C3.34315 22 2 20.6569 2 19C2 17.3431 3.34315 16 5 16C6.65685 16 8 17.3431 8 19Z" strokeWidth="1.5" stroke="#00A63E" />
      <path d="M22 19C22 20.6569 20.6569 22 19 22C17.3431 22 16 20.6569 16 19C16 17.3431 17.3431 16 19 16C20.6569 16 22 17.3431 22 19Z" strokeWidth="1.5" stroke="#00A63E" />
    </svg>
  );
}

function ApiIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 16L19.8398 17.5858C20.6133 18.2525 21 18.5858 21 19C21 19.4142 20.6133 19.7475 19.8398 20.4142L18 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#9810FA" />
      <path d="M14 16L12.1602 17.5858C11.3867 18.2525 11 18.5858 11 19C11 19.4142 11.3867 19.7475 12.1602 20.4142L14 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#9810FA" />
      <path d="M20 13.0032V7.8199C20 6.12616 20 5.27929 19.732 4.60291C19.3013 3.51555 18.3902 2.65784 17.2352 2.25228C16.5168 2 15.6173 2 13.8182 2C10.6698 2 9.09563 2 7.83836 2.44148C5.81714 3.15122 4.22281 4.6522 3.46894 6.55509C3 7.73875 3 9.22077 3 12.1848V14.731C3 17.8013 3 19.3364 3.8477 20.4025C4.09058 20.708 4.37862 20.9792 4.70307 21.2078C5.61506 21.8506 6.85019 21.9757 9 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#9810FA" />
      <path d="M3 12C3 10.159 4.49238 8.66667 6.33333 8.66667C6.99912 8.66667 7.78404 8.78333 8.43137 8.60988C9.00652 8.45576 9.45576 8.00652 9.60988 7.43136C9.78333 6.78404 9.66667 5.99912 9.66667 5.33333C9.66667 3.49238 11.1591 2 13 2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#9810FA" />
    </svg>
  );
}

function CertIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 21L12 19L16 21V13H8V21Z" stroke="#DEA508" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 3H18C19.1046 3 20 3.89543 20 5V11C20 12.1046 19.1046 13 18 13H6C4.89543 13 4 12.1046 4 11V5C4 3.89543 4.89543 3 6 3Z" stroke="#DEA508" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 7H16M8 10H13" stroke="#DEA508" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M16 2V6M8 2V6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#F2184F" />
      <path d="M13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#F2184F" />
      <path d="M3 10H21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#F2184F" />
      <path d="M12.1258 14H12.0008M12.1258 18H12.0008M7.625 14H7.5M7.625 18H7.5M16.625 14H16.5M12.2508 14C12.2508 14.1381 12.1389 14.25 12.0008 14.25C11.8628 14.25 11.7508 14.1381 11.7508 14C11.7508 13.8619 11.8628 13.75 12.0008 13.75C12.1389 13.75 12.2508 13.8619 12.2508 14ZM12.2508 18C12.2508 18.1381 12.1389 18.25 12.0008 18.25C11.8628 18.25 11.7508 18.1381 11.7508 18C11.7508 17.8619 11.8628 17.75 12.0008 17.75C12.1389 17.75 12.2508 17.8619 12.2508 18ZM7.75 14C7.75 14.1381 7.63807 14.25 7.5 14.25C7.36193 14.25 7.25 14.1381 7.25 14C7.25 13.8619 7.36193 13.75 7.5 13.75C7.63807 13.75 7.75 13.8619 7.75 14ZM7.75 18C7.75 18.1381 7.63807 18.25 7.5 18.25C7.36193 18.25 7.25 18.1381 7.25 18C7.25 17.8619 7.36193 17.75 7.5 17.75C7.63807 17.75 7.75 17.8619 7.75 18ZM16.75 14C16.75 14.1381 16.6381 14.25 16.5 14.25C16.3619 14.25 16.25 14.1381 16.25 14C16.25 13.8619 16.3619 13.75 16.5 13.75C16.6381 13.75 16.75 13.8619 16.75 14Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#F2184F" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5.04798 8.60657L2.53784 8.45376C4.33712 3.70477 9.503 0.999917 14.5396 2.34474C19.904 3.77711 23.0904 9.26107 21.6565 14.5935C20.2227 19.926 14.7116 23.0876 9.3472 21.6553C5.36419 20.5917 2.58192 17.2946 2 13.4844" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#F2184F" />
      <path d="M12 8V12L14 14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#F2184F" />
    </svg>
  );
}

function LaptopIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.5 16.5V8.5C20.5 6.14298 20.5 4.96447 19.7677 4.23223C19.0355 3.5 17.857 3.5 15.5 3.5H8.5C6.14298 3.5 4.96446 3.5 4.23223 4.23223C3.5 4.96447 3.5 6.14298 3.5 8.5V16.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#F2184F" />
      <path d="M21.9842 20.5H2.01579C1.63285 20.5 1.38379 20.1088 1.55505 19.7764L3.5 16.5H20.5L22.4449 19.7764C22.6162 20.1088 22.3671 20.5 21.9842 20.5Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#F2184F" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="curriculum-list-icon">
      <path d="M9.12109 5H21.1211" strokeWidth="1.5" strokeLinecap="round" stroke="#2D3B58" />
      <path d="M9.12109 12H21.1211" strokeWidth="1.5" strokeLinecap="round" stroke="#2D3B58" />
      <path d="M9.12109 19H21.1211" strokeWidth="1.5" strokeLinecap="round" stroke="#2D3B58" />
      <path d="M3.24609 5H3.12109M3.37109 5C3.37109 5.13807 3.25916 5.25 3.12109 5.25C2.98302 5.25 2.87109 5.13807 2.87109 5C2.87109 4.86193 2.98302 4.75 3.12109 4.75C3.25916 4.75 3.37109 4.86193 3.37109 5Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#2D3B58" />
      <path d="M3.24609 12H3.12109M3.37109 12C3.37109 12.1381 3.25916 12.25 3.12109 12.25C2.98302 12.25 2.87109 12.1381 2.87109 12C2.87109 11.8619 2.98302 11.75 3.12109 11.75C3.25916 11.75 3.37109 11.8619 3.37109 12Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#2D3B58" />
      <path d="M3.24609 19H3.12109M3.37109 19C3.37109 19.1381 3.25916 19.25 3.12109 19.25C2.98302 19.25 2.87109 19.1381 2.87109 19C2.87109 18.8619 2.98302 18.75 3.12109 18.75C3.25916 18.75 3.37109 18.8619 3.37109 19Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#2D3B58" />
    </svg>
  );
}

function TopicTick() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="curriculum-topic-tick"
    >
      <path
        d="M17 3.33794C15.5291 2.48709 13.8214 2.00012 12 2.00012C6.47715 2.00012 2 6.47727 2 12.0001C2 17.5229 6.47715 22.0001 12 22.0001C17.5228 22.0001 22 17.5229 22 12.0001C22 11.3152 21.9311 10.6463 21.8 10.0001"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#F2184F"
      />
      <path
        d="M8 12.5001C8 12.5001 9.5 12.5001 11.5 16.0001C11.5 16.0001 17.0588 6.83345 22 5.00012"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F2184F"
      />
    </svg>
  );
}

function PrivacyShield() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1.5L13 3.5V7.5C13 10.8 10.7 13.6 8 14.5C5.3 13.6 3 10.8 3 7.5V3.5L8 1.5Z" stroke="#00A63E" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M5.8 7.8L7.3 9.3L10.4 6.2" stroke="#00A63E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HighlightIcon({
  type,
}: {
  type: CoursePageContent["curriculum"]["highlights"][number]["icon"];
}) {
  if (type === "book") return <BookIcon />;
  if (type === "automation") return <AutomationIcon />;
  if (type === "api") return <ApiIcon />;
  return <CertIcon />;
}

function FeeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="#2D3B58" strokeWidth="1.5" />
      <path d="M7 12h10M12 9.5v5" stroke="#2D3B58" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MetaIcon({
  type,
}: {
  type: CoursePageContent["curriculum"]["seatMeta"][number]["icon"];
}) {
  if (type === "calendar") return <CalendarIcon />;
  if (type === "clock") return <ClockIcon />;
  if (type === "fee") return <FeeIcon />;
  return <LaptopIcon />;
}

export default function CourseCurriculum({
  curriculum,
  courseName,
}: {
  curriculum: CoursePageContent["curriculum"];
  courseName: string;
}) {
  const modules = curriculum.modules;
  const seatMeta = curriculum.seatMeta;
  const placedStudents =
    curriculum.placedStudents && curriculum.placedStudents.length > 0
      ? curriculum.placedStudents
      : LATEST_PLACED_STUDENTS;
  const hasMultipleStudents = placedStudents.length > 1;
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState(0);
  const [fullName, setFullName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [batch, setBatch] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const batchLabel =
      BATCH_OPTIONS.find((option) => option.value === batch)?.label || batch;

    if (
      !trimmedName ||
      !trimmedPhone ||
      !trimmedEmail ||
      !batch ||
      !validateEmail(trimmedEmail)
    ) {
      setError(
        !trimmedEmail || validateEmail(trimmedEmail)
          ? "Please fill out all required fields."
          : "Invalid email format.",
      );
      return;
    }
    if (isLoading) return;

    setError("");
    setIsLoading(true);

    const fullPhone = `${countryCode} ${trimmedPhone}`;
    const enquiryMessage = `Course: ${courseName}\nPreferred batch: ${batchLabel}`;
    const api = process.env.NEXT_PUBLIC_API_URL;
    const recipientEmail =
      process.env.NEXT_PUBLIC_CONTACT_EMAIL || SEO_CONFIG.contact.email;

    try {
      if (api) {
        const response = await fetch(api, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            company: `${courseName} — ${batchLabel}`,
            phone: fullPhone,
            message: enquiryMessage,
            course: courseName,
            batch: batchLabel,
            type: "Infinitech CoursePage",
            server: process.env.NEXT_PUBLIC_SERVER,
            duedlKey: process.env.NEXT_PUBLIC_LEAD_KEY || "INFINITECH",
          }),
        });

        const responseData = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(responseData.message || "Request failed");
        }
      } else {
        const response = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
          {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              _subject: `New Infinitech Course Enquiry: ${courseName} — ${trimmedName}`,
              _template: "table",
              name: trimmedName,
              email: trimmedEmail,
              phone: fullPhone,
              course: courseName,
              batch: batchLabel,
              message: enquiryMessage,
            }),
          },
        );

        const responseData = await response.json().catch(() => ({}));
        if (!response.ok || responseData.success === "false") {
          throw new Error(responseData.message || "Failed to send email");
        }
      }

      router.push("/thankyou/");
    } catch (submitError) {
      console.error("Error submitting course form:", submitError);
      setError("An unexpected error has occurred! Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="curriculum" className="curriculum-section page-gutter">
      <div className="curriculum-heading">
        <h2 className="curriculum-title">
          Course <span className="hire-title-accent">Curriculum</span>
        </h2>
        <p className="curriculum-subtitle">{curriculum.subtitle}</p>
      </div>

      <div className="curriculum-layout">
        <div className="curriculum-modules">
          {modules.map((module, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={module.title}
                className={`curriculum-module${isOpen ? " is-open" : ""}`}
              >
                <div
                  className={`curriculum-module-index${isOpen ? " is-active" : ""}`}
                  aria-hidden="true"
                >
                  <span className="curriculum-module-number">{index + 1}</span>
                  {index < modules.length - 1 ? (
                    <span className="curriculum-module-line" />
                  ) : null}
                </div>
                <div className="curriculum-module-card">
                  <button
                    type="button"
                    className="curriculum-module-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span className="curriculum-module-trigger-main">
                      <ListIcon />
                      <span className="curriculum-module-title">{module.title}</span>
                    </span>
                    <ChevronDown
                      className={`curriculum-module-chevron${isOpen ? " is-open" : ""}`}
                      strokeWidth={2}
                    />
                  </button>
                  <ul className="curriculum-topic-list">
                    {module.topics.map((topic) => (
                      <li key={topic} className="curriculum-topic-item">
                        <TopicTick />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="curriculum-aside">
          <div className="curriculum-placed-card">
            <h3 className="curriculum-aside-title">Latest Placed Student</h3>

            <div className="curriculum-placed-body">
              {hasMultipleStudents ? (
                <Swiper
                  modules={[Autoplay, Pagination]}
                  slidesPerView={1}
                  spaceBetween={12}
                  loop
                  autoplay={{ delay: 3500, disableOnInteraction: false }}
                  pagination={{ clickable: true }}
                  className="curriculum-placed-swiper"
                >
                  {placedStudents.map((student) => (
                    <SwiperSlide key={student.name}>
                      <PlacedStudentSlide student={student} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              ) : (
                <PlacedStudentSlide student={placedStudents[0]} />
              )}
            </div>

            <a href="/placement/" className="demo-btn curriculum-placed-cta">
              View Placements
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="curriculum-seat-card">
            <div className="curriculum-seat-heading">
              <h3 className="curriculum-aside-title">Reserve Your Seat</h3>
              <p className="curriculum-seat-copy">
                Fill out the form and our team will get in touch with you.
              </p>
            </div>

            <div className="curriculum-seat-meta">
              {seatMeta.map((item) => (
                <div key={`${item.label}-${item.value}`} className="curriculum-seat-meta-item">
                  <MetaIcon type={item.icon} />
                  <div>
                    <p className="curriculum-seat-meta-label">{item.label}</p>
                    <p className="curriculum-seat-meta-value">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <form className="curriculum-form" onSubmit={handleSubmit} noValidate>
              <label className="curriculum-form-field">
                <span>
                  Full Name<span className="curriculum-required">*</span>
                </span>
                <input
                  type="text"
                  className="curriculum-form-input"
                  placeholder="Enter Full Name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  required
                />
              </label>

              <label className="curriculum-form-field">
                <span>
                  Phone Number<span className="curriculum-required">*</span>
                </span>
                <div className="curriculum-phone-row">
                  <select
                    className="curriculum-form-input curriculum-phone-code"
                    value={countryCode}
                    onChange={(event) => setCountryCode(event.target.value)}
                    aria-label="Country code"
                  >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+971">+971</option>
                  </select>
                  <input
                    type="tel"
                    className="curriculum-form-input"
                    placeholder="0000000000"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    required
                  />
                </div>
              </label>

              <label className="curriculum-form-field">
                <span>
                  Email<span className="curriculum-required">*</span>
                </span>
                <input
                  type="email"
                  className="curriculum-form-input"
                  placeholder="Enter Email Address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </label>

              <label className="curriculum-form-field">
                <span>
                  Preferred Batch<span className="curriculum-required">*</span>
                </span>
                <select
                  className="curriculum-form-input curriculum-form-select"
                  value={batch}
                  onChange={(event) => setBatch(event.target.value)}
                  required
                >
                  <option value="" disabled>
                    Select Preferred Batch
                  </option>
                  {BATCH_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              {error ? <p className="curriculum-form-error">{error}</p> : null}

              <div className="curriculum-seat-footer">
                <button
                  type="submit"
                  className="demo-btn curriculum-enroll-btn"
                  disabled={isLoading}
                >
                  {isLoading ? "Sending..." : "Enroll Now"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <p className="curriculum-privacy">
                  <PrivacyShield />
                  <span>
                    Your name, phone, and email are used only to reply.{" "}
                    <a href="/privacy/">Privacy Policy</a>
                    {" · "}
                    <a href="/terms/">Terms</a>
                  </span>
                </p>
              </div>
            </form>
          </div>
        </aside>
      </div>
    </section>
  );
}
