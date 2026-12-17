import { ArrowRight } from "lucide-react";

const HIGHLIGHTS = [
  "18+ Years Industry Experience",
  "7,000+ Students Mentored",
  "Full Stack & AI Mentor",
];

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="founder-check"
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

function QuoteMarkIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12.5689 6.07887C7.54847 9.30303 4.75942 13.0557 4.20171 17.3368C3.33347 24.0016 9.2936 27.2638 12.3135 24.3327C15.3335 21.4016 13.5232 17.6813 11.3365 16.6644C9.14973 15.6474 7.81247 16.0016 8.04573 14.6426C8.279 13.2836 11.3901 9.51576 14.1233 7.76103C14.3046 7.60683 14.3736 7.30763 14.199 7.08063C14.0841 6.93136 13.8589 6.63859 13.5232 6.20231C13.2297 5.82079 12.9485 5.83507 12.5689 6.07887Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#F8BD05"
      />
      <path
        d="M25.7861 6.07887C20.7658 9.30303 17.9767 13.0557 17.419 17.3368C16.5508 24.0016 22.5109 27.2638 25.5309 24.3327C28.5508 21.4016 26.7405 17.6813 24.5538 16.6644C22.3671 15.6474 21.0297 16.0016 21.2631 14.6426C21.4963 13.2836 24.6074 9.51576 27.3406 7.76103C27.5219 7.60683 27.5909 7.30763 27.4163 7.08063C27.3015 6.93136 27.0762 6.63859 26.7405 6.20231C26.447 5.82079 26.1658 5.83507 25.7861 6.07887Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#F8BD05"
      />
    </svg>
  );
}

export default function AboutFounder() {
  return (
    <section className="founder-section page-gutter">
      <div className="founder-heading">
        <h2 className="founder-title">
          The Vision Behind{" "}
          <span className="founder-title-accent">Infinitech</span>
        </h2>
        <p className="founder-subtitle">
          A vision to make quality technical education accessible, practical,
          and career-oriented for every aspiring developer.
        </p>
      </div>

      <article className="founder-card">
        <span className="founder-card-accent" aria-hidden="true" />
        <div className="founder-card-media">
          <img
            src="/images/Aboutus/founder.webp"
            alt="Jigar Pandya, Founder of Infinitech"
            className="founder-card-photo" decoding="async" fetchPriority="low" loading="lazy" />
        </div>

        <div className="founder-card-content">
          <div className="founder-card-top">
            <span className="founder-badge">Founder</span>
            <img
              src="/images/HomePage/infinitechLogo.svg"
              alt="Infinitech"
              className="founder-card-logo" decoding="async" fetchPriority="low" loading="lazy" />
          </div>

          <h3 className="founder-name">Jigar Pandya</h3>

          <p className="founder-bio">
            After{" "}
            <span className="founder-bio-accent">18+</span> years in software
            development and technical training, I&apos;m dedicated to creating
            industry-ready professionals through hands-on learning and real-world
            projects. I believe education should empower you with confidence,
            practical skills, and your first offer letter, not just a
            certificate.
          </p>

          <ul className="founder-highlights">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="founder-highlight">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <blockquote className="founder-quote">
            <QuoteMarkIcon className="founder-quote-icon" />
            <p className="founder-quote-text">
              Education is not about syllabus completion — it&apos;s about
              confidence, projects, and your first offer letter. That has been
              our promise for years.
            </p>
          </blockquote>

          <a href="/meet-jigar/" className="demo-btn founder-cta inline-flex">
            Know more
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </article>
    </section>
  );
}
