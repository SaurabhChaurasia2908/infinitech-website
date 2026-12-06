const STATS = [
  { value: "10,000+", label: "Students Trained" },
  { value: "500+", label: "Hiring Partners" },
  { value: "12+", label: "Industry Courses" },
  { value: "100%", label: "Internship Guarantee" },
];

export default function HomeStats() {
  return (
    <section className="stats-bar">
        {STATS.map((stat) => (
          <div key={stat.label} className="min-w-[45%] text-center lg:min-w-0">
            <p className="poppinsFont text-[32px] font-semibold leading-none text-[#F08A12] sm:text-[36px]">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-[#7A828C]">{stat.label}</p>
          </div>
        ))}
    </section>
  );
}
