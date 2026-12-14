import { Fragment } from "react";

function StarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      className="placement-stat-icon"
      aria-hidden="true"
    >
      <path
        d="M14.8714 3.73152L16.7779 7.57594C17.0379 8.1111 17.7311 8.62441 18.3161 8.7227L21.7715 9.30155C23.9813 9.6729 24.5013 11.2893 22.9089 12.8839L20.2225 15.5924C19.7675 16.0511 19.5185 16.9357 19.6592 17.5693L20.4284 20.9222C21.0349 23.5761 19.6375 24.6028 17.3087 23.2157L14.0698 21.2826C13.485 20.9331 12.5209 20.9331 11.9251 21.2826L8.6863 23.2157C6.36821 24.6028 4.96004 23.5652 5.56664 20.9222L6.33572 17.5693C6.47653 16.9357 6.2274 16.0511 5.77244 15.5924L3.08608 12.8839C1.50459 11.2893 2.0137 9.6729 4.22345 9.30155L7.6789 8.7227C8.25301 8.62441 8.94626 8.1111 9.20623 7.57594L11.1127 3.73152C12.1526 1.64548 13.8423 1.64548 14.8714 3.73152Z"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#placement_stat_star)"
      />
      <defs>
        <linearGradient
          id="placement_stat_star"
          x1="12.9998"
          y1="2.16699"
          x2="12.9998"
          y2="23.8337"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DEA508" />
          <stop offset="1" stopColor="#DD8600" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      className="placement-stat-icon"
      aria-hidden="true"
    >
      <path
        d="M16.2497 2.16699H10.833"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#placement_stat_clock_0)"
      />
      <path
        d="M4.33333 14.6253C4.33333 9.5397 8.45605 5.41699 13.5417 5.41699C16.0845 5.41699 18.3866 6.44766 20.0529 8.11405M20.0529 8.11405C21.7193 9.78043 22.75 12.0825 22.75 14.6253C22.75 19.7109 18.6273 23.8337 13.5417 23.8337H3.25M20.0529 8.11405L21.6667 6.50033"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#placement_stat_clock_1)"
      />
      <path
        d="M8.66667 20.583H3.25"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#placement_stat_clock_2)"
      />
      <path
        d="M6.5 17.333H3.25"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#placement_stat_clock_3)"
      />
      <path
        d="M13.542 14.6247L17.3337 10.833"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#placement_stat_clock_4)"
      />
      <defs>
        <linearGradient
          id="placement_stat_clock_0"
          x1="13.5413"
          y1="2.16699"
          x2="13.5413"
          y2="3.16699"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DEA508" />
          <stop offset="1" stopColor="#DD8600" />
        </linearGradient>
        <linearGradient
          id="placement_stat_clock_1"
          x1="13"
          y1="5.41699"
          x2="13"
          y2="23.8337"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DEA508" />
          <stop offset="1" stopColor="#DD8600" />
        </linearGradient>
        <linearGradient
          id="placement_stat_clock_2"
          x1="5.95833"
          y1="20.583"
          x2="5.95833"
          y2="21.583"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DEA508" />
          <stop offset="1" stopColor="#DD8600" />
        </linearGradient>
        <linearGradient
          id="placement_stat_clock_3"
          x1="4.875"
          y1="17.333"
          x2="4.875"
          y2="18.333"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DEA508" />
          <stop offset="1" stopColor="#DD8600" />
        </linearGradient>
        <linearGradient
          id="placement_stat_clock_4"
          x1="15.4378"
          y1="10.833"
          x2="15.4378"
          y2="14.6247"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DEA508" />
          <stop offset="1" stopColor="#DD8600" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function StatDivider() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1"
      height="80"
      viewBox="0 0 1 80"
      fill="none"
      className="placement-stat-divider"
      aria-hidden="true"
    >
      <path d="M0.5 0L0.499997 80" stroke="#DEE2EA" />
    </svg>
  );
}

const STATS = [
  {
    value: "500+",
    label: "Students placed in leading IT firms and MNCs.",
  },
  {
    value: "100%",
    label: "Practical project-based learning approach.",
  },
  {
    value: "4.8/5",
    label: "Average trainer rating from industry professionals.",
    icon: "star" as const,
  },
  {
    value: "24/7",
    label: "Lifetime access to course materials and community support.",
    icon: "clock" as const,
  },
];

export default function PlacementStats() {
  return (
    <section
      className="placement-stats-bar"
      aria-label="Placement outcomes and support"
    >
      {STATS.map((stat, index) => (
        <Fragment key={stat.label}>
          {index > 0 ? <StatDivider /> : null}
          <div className="placement-stat-item">
            <p className="placement-stat-value">
              <span className="placement-stat-number">{stat.value}</span>
              {stat.icon === "star" ? <StarIcon /> : null}
              {stat.icon === "clock" ? <ClockIcon /> : null}
            </p>
            <p className="placement-stat-label">{stat.label}</p>
          </div>
        </Fragment>
      ))}
    </section>
  );
}
