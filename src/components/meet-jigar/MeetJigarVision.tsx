const STATS = [
  "18+ Years Industry Experience",
  "7,000+ Students Mentored",
  "Full Stack & AI Mentor",
];

function GreenCheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="meet-jigar-vision-check"
    >
      <path
        d="M20 6L9 17L4 12"
        stroke="#24835B"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MeetJigarVision() {
  return (
    <section className="meet-jigar-vision">
      <div className="meet-jigar-vision-inner">
        <div className="meet-jigar-vision-media">
          <img
            src="/images/Aboutus/mentoring_session.webp"
            alt="Jigar Pandya mentoring students during a hands-on coding session"
            className="meet-jigar-vision-photo"
            width={560}
            height={420} decoding="async" fetchPriority="low" loading="lazy" />
        </div>

        <div className="meet-jigar-vision-copy">
          <p className="meet-jigar-vision-eyebrow">Founder</p>
          <h2 className="meet-jigar-vision-title">
            The Vision Behind Infinitech
          </h2>
          <h3 className="meet-jigar-vision-name">Jigar Pandya</h3>

          <ul className="meet-jigar-vision-stats">
            {STATS.map((item) => (
              <li key={item} className="meet-jigar-vision-stat">
                <GreenCheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="meet-jigar-vision-bio">
            <p className="meet-jigar-vision-bio-label">Bio:</p>
            <p className="meet-jigar-vision-bio-text">
              After 18+ years in software development and technical training,
              I&apos;m dedicated to creating industry-ready professionals through
              hands-on learning and real-world projects. I believe education
              should empower you with confidence, practical skills, and your
              first offer letter, not just a certificate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
