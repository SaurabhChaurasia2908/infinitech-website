import { Fragment } from "react";

const STATS = [
  { value: "10,000", suffix: "+", label: "Students Trained" },
  { value: "1000", suffix: "+", label: "Career Transformations" },
  { value: "15", suffix: "+", label: "Years of Training Excellence" },
  { value: "25", suffix: "+", label: "Industry-Focused Courses" },
];

function StatDivider() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1"
      height="80"
      viewBox="0 0 1 80"
      fill="none"
      aria-hidden="true"
      className="hidden shrink-0 lg:block"
    >
      <path d="M0.5 0L0.499997 80" stroke="#DEE2EA" />
    </svg>
  );
}

export default function AboutStats() {
  return (
    <section className="about-stats-bar" aria-label="Infinitech by the numbers">
      {STATS.map((stat, index) => (
        <Fragment key={stat.label}>
          {index > 0 ? <StatDivider /> : null}
          <div className="about-stat-item">
            <p className="about-stat-value">
              <span className="about-stat-number">{stat.value}</span>
              <span className="about-stat-plus">{stat.suffix}</span>
            </p>
            <p className="about-stat-label">{stat.label}</p>
          </div>
        </Fragment>
      ))}
    </section>
  );
}
