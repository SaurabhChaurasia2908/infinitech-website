import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | Infinitech",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: false },
};

function BrowserWinkIllustration() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="124"
      height="112"
      viewBox="0 0 124 112"
      fill="none"
      aria-hidden="true"
      className="h-[92px] w-[104px] shrink-0 sm:h-[112px] sm:w-[124px]"
    >
      <rect
        x="3"
        y="3"
        width="118"
        height="106"
        rx="12"
        stroke="#2D3B58"
        strokeWidth="4"
        fill="#FFFDFB"
      />
      <line
        x1="3"
        y1="26"
        x2="121"
        y2="26"
        stroke="#2D3B58"
        strokeWidth="4"
      />
      <circle cx="17" cy="14.5" r="3.5" fill="#F2184F" />
      <circle cx="29" cy="14.5" r="3.5" fill="#F5A018" />
      <circle cx="41" cy="14.5" r="3.5" fill="#2D3B58" />
      {/* Winking left eye */}
      <line
        x1="44"
        y1="62"
        x2="54"
        y2="62"
        stroke="#2D3B58"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Open right eye */}
      <circle cx="77" cy="61" r="4.5" fill="#2D3B58" />
      {/* Mouth + tongue */}
      <line
        x1="48"
        y1="78"
        x2="76"
        y2="78"
        stroke="#2D3B58"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M65 78V87C65 90.3137 67.6863 93 71 93C74.3137 93 77 90.3137 77 87V78"
        stroke="#2D3B58"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#F2184F"
      />
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="bg-[linear-gradient(180deg,#FFFDFB_0%,#FFF8F1_100%)] px-6 py-20 sm:py-28">
      <section className="mx-auto max-w-3xl">
        <div className="flex items-center gap-6 sm:gap-8">
          <BrowserWinkIllustration />
          <span className="select-none bg-[linear-gradient(180deg,#DEA508_0%,#DD8600_100%)] bg-clip-text text-[84px] font-bold leading-none tracking-tight text-transparent sm:text-[128px]">
            404
          </span>
        </div>

        <h1 className="mt-6 text-3xl font-bold text-[#2D3B58] sm:text-[42px] sm:leading-tight">
          Page not found
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-[#667085] sm:text-lg">
          Looks like this page skipped class! The course or page you&apos;re
          looking for isn&apos;t here — head back home or explore our IT
          training programmes to get back on track.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/" className="demo-btn inline-flex">
            Back to Home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/courses/python/" className="explore-btn">
            Explore Courses
          </Link>
        </div>
      </section>
    </main>
  );
}
