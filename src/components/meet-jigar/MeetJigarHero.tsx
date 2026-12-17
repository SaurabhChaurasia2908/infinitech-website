const TAGS = ["18+ years", "7,000+ mentored", "Full Stack & AI"];

export default function MeetJigarHero() {
  return (
    <section className="meet-jigar-section">
      <div className="meet-jigar-inner">
        <div className="meet-jigar-copy">
          <p className="meet-jigar-eyebrow">Founder &amp; Lead Mentor</p>
          <h1 className="meet-jigar-title">Meet Jigar Pandya</h1>
          <p className="meet-jigar-body">
            A highly experienced Web &amp; Software Development Trainer with 18+
            Years of Industry Experience.
          </p>
          <ul className="meet-jigar-tags">
            {TAGS.map((tag) => (
              <li key={tag} className="meet-jigar-tag">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="meet-jigar-media">
          <img
            src="/images/Aboutus/founder.webp"
            alt="Jigar Pandya, Founder and Lead Mentor at Infinitech"
            className="meet-jigar-photo"
            width={430}
            height={372}
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
