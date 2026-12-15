import { ArrowRight, Star } from "lucide-react";

function RatingStars() {
  return (
    <div className="flex items-center gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <span key={index} className="relative inline-block h-[18px] w-[18px]">
          <Star
            className="h-[18px] w-[18px] text-[#E6E1DA]"
            fill="currentColor"
          />
          <span
            className="absolute inset-0 overflow-hidden text-[#F5B301]"
            style={{ width: index < 4 ? "100%" : "30%" }}
          >
            <Star className="h-[18px] w-[18px]" fill="currentColor" />
          </span>
        </span>
      ))}
    </div>
  );
}

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="page-gutter about-hero-banner">
        <div className="about-hero-stack">
          <h1 className="about-hero-title">
            Building{" "}
            <span className="about-hero-title-accent">
              Industry-Ready Developers
            </span>{" "}
            Through Practical Tech Training
          </h1>
          <p className="about-hero-copy">
            At Infinitech Training Institute, we believe learning should go
            beyond theory. Our programs are designed to help students, job
            seekers, freelancers, and working professionals build practical
            development skills that companies actively hire for.
          </p>
          <div className="about-hero-cta-row">
            <a href="/contact/" className="demo-btn inline-flex">
              Book Free Demo Class
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/contact/" className="explore-btn">
              Talk to a Career Advisor
            </a>
          </div>
          <div className="about-hero-rating">
            <RatingStars />
            <span className="font-semibold text-[#1C2430]">4.3</span>
            <span>550+ Google reviews across all centres</span>
          </div>
        </div>

        <div className="about-hero-visual relative">
          <img
            src="/images/Aboutus/abouUsBanner.webp"
            alt="Infinitech trainers and students together at the institute"
            className="about-hero-image"
          />
          <span className="about-hero-fade" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
