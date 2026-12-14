import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You | Infinitech",
  description: "Thank you for contacting Infinitech Training Institute.",
  robots: { index: false, follow: false },
};

function BrowserHappyIllustration() {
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
      {/* Happy eyes */}
      <circle cx="47" cy="58" r="4.5" fill="#2D3B58" />
      <circle cx="77" cy="58" r="4.5" fill="#2D3B58" />
      {/* Big smile */}
      <path
        d="M46 73C50.5 82 73.5 82 78 73"
        stroke="#F2184F"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ThankYouPage() {
  return (
    <main className="bg-[linear-gradient(180deg,#FFFDFB_0%,#FFF8F1_100%)] px-6 py-20 sm:py-28">
      <section className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center gap-6 sm:gap-8">
          <BrowserHappyIllustration />
          <span className="select-none bg-[linear-gradient(180deg,#DEA508_0%,#DD8600_100%)] bg-clip-text text-[54px] font-bold leading-none tracking-tight text-transparent sm:text-[84px]">
            Thank You!
          </span>
        </div>

        <h1 className="mt-6 text-3xl font-bold text-[#2D3B58] sm:text-[42px] sm:leading-tight">
          You&apos;re one step closer to your IT career
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-[#667085] sm:text-lg">
          We&apos;ve received your enquiry! One of our career counselors will
          reach out within 24 hours to help you pick the right batch and
          schedule your free demo class.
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

        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[#F0E7DC] pt-6 text-sm text-[#667085]">
          <PhoneCall className="h-4 w-4 text-[#F2184F]" />
          <span>Want to talk right away? Call us at</span>
          <a
            href="tel:+919619404202"
            className="font-semibold text-[#2D3B58] hover:text-[#F2184F]"
          >
            +91 9619 404 202
          </a>
        </div>
      </section>
    </main>
  );
}
