import { ArrowRight, Star } from "lucide-react";
import type { CoursePageContent } from "./types";

function RatingStars() {
  return (
    <div className="course-hero-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <span key={index} className="course-hero-star">
          <Star className="course-hero-star-base" fill="currentColor" />
          <span
            className="course-hero-star-fill"
            style={{ width: index < 4 ? "100%" : "50%" }}
          >
            <Star fill="currentColor" />
          </span>
        </span>
      ))}
    </div>
  );
}

export default function CourseHero({
  hero,
}: {
  hero: CoursePageContent["hero"];
}) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="page-gutter course-hero-banner">
        <div className="course-hero-stack">
          <h1 className="course-hero-title">
            {hero.titleBefore}{" "}
            <span className="course-hero-title-accent">{hero.titleAccent}</span>{" "}
            {hero.titleAfter}
          </h1>
          <p className="course-hero-copy">{hero.copy}</p>
          <div className="course-hero-cta-row">
            <a href="/contact/" className="demo-btn course-hero-btn">
              Book Free Demo Class
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/contact/" className="explore-btn course-hero-btn">
              Talk to a Career Advisor
            </a>
          </div>
          <div className="course-hero-rating">
            <RatingStars />
            <span className="course-hero-rating-score">4.3</span>
            <span className="course-hero-rating-text">
              550+ Google reviews across all centres
            </span>
          </div>
        </div>

        <div className="course-hero-visual">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            className="course-hero-image"
            width={584}
            height={466}
          />
        </div>
      </div>
    </section>
  );
}
