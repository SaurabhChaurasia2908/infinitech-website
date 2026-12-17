function VisionIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="vision-card-icon"
    >
      <path
        d="M22 12C22 12 19 19 12 19C5 19 2 12 2 12C2 12 5 5 12 5C18.5 5 22 12 22 12Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        stroke="#155DFC"
      />
      <path
        d="M11.6769 8.67738C11.8274 8.44087 12.1726 8.44087 12.3231 8.67738L12.7586 9.36157C13.2401 10.1182 13.8818 10.7599 14.6384 11.2414L15.3226 11.6769C15.5591 11.8274 15.5591 12.1726 15.3226 12.3231L14.6384 12.7586C13.8818 13.2401 13.2401 13.8818 12.7586 14.6384L12.3231 15.3226C12.1726 15.5591 11.8274 15.5591 11.6769 15.3226L11.2414 14.6384C10.7599 13.8818 10.1182 13.2401 9.36157 12.7586L8.67738 12.3231C8.44087 12.1726 8.44087 11.8274 8.67738 11.6769L9.36157 11.2414C10.1182 10.7599 10.7599 10.1182 11.2414 9.36157L11.6769 8.67738Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        stroke="#155DFC"
      />
    </svg>
  );
}

function MissionIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="vision-card-icon"
    >
      <path
        d="M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#F8BD05"
      />
      <path
        d="M14 2.20004C13.3538 2.06886 12.6849 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 11.3151 21.9311 10.6462 21.8 10"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#F8BD05"
      />
      <path
        d="M12.0303 11.9624L16.5832 7.40949M19.7404 4.34451L19.1872 2.35737C19.0853 2.03 18.6914 1.89954 18.4259 2.11651C16.9898 3.29007 15.4254 4.8708 16.703 7.36408C19.2771 8.56444 20.7466 6.94573 21.8733 5.58519C22.0975 5.31449 21.9623 4.90756 21.6247 4.80994L19.7404 4.34451Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F8BD05"
      />
    </svg>
  );
}

export default function AboutVisionMission() {
  return (
    <section className="vision-section page-gutter">
      <div className="vision-heading">
        <h2 className="vision-title">
          Our <span className="vision-title-accent">Vision</span> &amp;{" "}
          <span className="vision-title-accent">Mission</span>
        </h2>
        <p className="vision-subtitle">
          Preparing the next generation of software professionals with
          future-ready skills and real-world expertise.
        </p>
      </div>

      <div className="vision-layout">
        <div className="vision-cards">
          <article className="vision-card">
            <div className="vision-card-label vision-card-label-vision">
              <VisionIcon />
              <span>Vision</span>
            </div>
            <h3 className="vision-card-title">
              To Build the Next Generation of Skilled and Employable Developers
            </h3>
            <p className="vision-card-body">
              We envision creating a learning ecosystem where students gain
              practical, industry-relevant technology skills that help them
              confidently build careers in software development.
            </p>
          </article>

          <article className="vision-card">
            <div className="vision-card-label vision-card-label-mission">
              <MissionIcon />
              <span>Mission</span>
            </div>
            <h3 className="vision-card-title">
              Delivering Real-World Technical Education That Creates Career
              Opportunities
            </h3>
            <p className="vision-card-body">
              Our mission is to make high-quality, practical IT training
              accessible through hands-on projects, mentorship, and industry
              exposure that helps every learner become job-ready.
            </p>
          </article>
        </div>

        <div className="vision-visual">
          <img
            src="/images/Aboutus/vission.webp"
            alt="Rocket launching from a laptop representing Infinitech vision"
            className="vision-image" decoding="async" fetchPriority="low" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
