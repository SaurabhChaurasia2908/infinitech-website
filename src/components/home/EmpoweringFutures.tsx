import { ArrowRight } from "lucide-react";

const INITIATIVES = [
  "Building confidence in students.",
  "Creating job-ready developers.",
  "Supporting startups and innovation.",
  "Reducing the skill gap in the IT industry.",
  "Encouraging a culture of knowledge sharing.",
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
      className="empower-tick"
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

export default function EmpoweringFutures() {
  return (
    <section className="empower-section page-gutter">
      <div className="empower-layout">
        <div
          className="empower-image"
          role="img"
          aria-label="Infinitech mentor teaching students in a classroom"
        />

        <div className="empower-copy">
          <h2 className="empower-title">
            Empowering Futures Through{" "}
            <span className="empower-title-accent">Accessible</span>
            <br />
            <span className="empower-title-accent">Technology Education</span>
          </h2>
          <p className="empower-body">
            We believe that education should never be limited by affordability. Our &quot;Give
            Back to Society&quot; initiative is built on the idea of making quality technical
            learning accessible to everyone. By offering industry-relevant skills at minimal
            cost, we are not just teaching technology, we are creating opportunities, shaping
            careers, and driving meaningful change in society.
          </p>
          <h3 className="empower-initiatives-title">Our Impact Initiatives</h3>
          <ul className="empower-list">
            {INITIATIVES.map((item) => (
              <li key={item} className="empower-item">
                <TickIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a href="/contact/" className="demo-btn mt-8 inline-flex">
            Enroll Now &amp; Start Learning
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
