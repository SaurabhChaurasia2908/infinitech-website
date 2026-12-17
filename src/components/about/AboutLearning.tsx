import { ArrowRight } from "lucide-react";

const ACTIVITIES = [
  "Coding workshops",
  "Technical seminars",
  "Web development sessions",
  "Career guidance programs",
  "Portfolio reviews",
  "Open-source awareness",
];

function TickIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="about-learning-tick"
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

export default function AboutLearning() {
  return (
    <section className="about-learning-section page-gutter">
      <div className="about-learning-layout">
        <div className="about-learning-visual relative">
          <img
            src="/images/Aboutus/learning.webp"
            alt="Students attending a technical seminar at Infinitech"
            className="about-learning-image" decoding="async" fetchPriority="low" loading="lazy" />
          <span className="about-learning-fade" aria-hidden="true" />
        </div>

        <div className="about-learning-copy">
          <h2 className="about-learning-title">
            <span className="about-learning-title-accent">Learning</span> Beyond
            the Curriculum
          </h2>
          <p className="about-learning-subtitle">
            We believe strong developer communities create stronger developers
          </p>
          <h3 className="about-learning-list-heading">
            Our institute regularly encourages participation in:
          </h3>
          <ul className="about-learning-list">
            {ACTIVITIES.map((item) => (
              <li key={item} className="about-learning-item">
                <TickIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a href="/contact/" className="demo-btn about-learning-cta inline-flex">
            Your Dream Tech Career Starts Here
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
