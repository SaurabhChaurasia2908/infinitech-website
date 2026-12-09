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

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFDFB_0%,#FFF8F1_100%)]">
      <div className="page-gutter hero-banner grid items-center gap-8 pb-8 pt-10 lg:pb-4 lg:pt-8">
        <div className="hero-copy-block">
          <h1 className="hero-title">
            Learn Deep. Get Hired. India’s Most{" "}
            <span className="hero-title-accent">Career-Focused</span> IT
            Training Institute.
          </h1>
          <p className="hero-copy">
            At Infinitech Training Institute, we go beyond theory. Our students
            graduate with real projects, a portfolio, and the skills companies
            actually hire for.
          </p>
        </div>

        <div className="hero-visual relative">
          <img
            src="/images/HomePage/homepageBanner.webp"
            alt="Infinitech student with a laptop and programming skills"
            className="hero-banner-image"
            fetchPriority="high"
            decoding="async"
          />
          <span
            className="hero-banner-fade hero-banner-fade-left"
            aria-hidden="true"
          />
          <span
            className="hero-banner-fade hero-banner-fade-top"
            aria-hidden="true"
          />
          <span
            className="hero-banner-fade hero-banner-fade-bottom"
            aria-hidden="true"
          />
        </div>

        <div className="hero-actions">
          <div className="hero-cta-row mt-0 flex flex-wrap items-center gap-[20px] lg:mt-8">
            <a href="/contact/" className="demo-btn inline-flex">
              Book Free Demo Class
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#courses" className="explore-btn">
              Explore Courses
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-[#5E6772]">
            <RatingStars />
            <span className="font-semibold text-[#1C2430]">4.3</span>
            <span>550+ Google reviews across all centres</span>
          </div>
        </div>
      </div>
    </section>
  );
}
