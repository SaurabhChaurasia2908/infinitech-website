const STATS = [
  { value: "10,000", suffix: "+", label: "Students Trained" },
  { value: "1000", suffix: "+", label: "Career Transformations" },
  { value: "15", suffix: "+", label: "Years of Training Excellence" },
  { value: "25", suffix: "+", label: "Industry-Focused Courses" },
];

export default function AboutStats() {
  return (
    <section className="about-stats-bar" aria-label="Infinitech by the numbers">
      {STATS.map((stat) => (
        <div key={stat.label} className="about-stat-item">
          <p className="about-stat-value">
            <span className="about-stat-number">{stat.value}</span>
            <span className="about-stat-plus">{stat.suffix}</span>
          </p>
          <p className="about-stat-label">{stat.label}</p>
        </div>
      ))}
    </section>
  );
}
