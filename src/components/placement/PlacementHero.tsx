import { ArrowRight, Star } from "lucide-react";

function RatingStars() {
  return (
    <div className="placement-hero-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <span key={index} className="placement-hero-star">
          <Star
            className="placement-hero-star-base"
            fill="currentColor"
          />
          <span
            className="placement-hero-star-fill"
            style={{ width: index < 4 ? "100%" : "30%" }}
          >
            <Star fill="currentColor" />
          </span>
        </span>
      ))}
    </div>
  );
}

export default function PlacementHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="page-gutter placement-hero-banner">
        <div className="placement-hero-stack">
          <h1 className="placement-hero-title">
            Placement{" "}
            <span className="placement-hero-title-accent">Success</span>
          </h1>
          <p className="placement-hero-copy">
            Infinitech Training Institute has empowered many students since
            2008. Turning learning into careers. Most of the students from our
            latest batch were placed within 90 days after completing the
            program
          </p>
          <div className="placement-hero-cta-row">
            <a href="/contact/" className="demo-btn placement-hero-btn">
              Book Free Demo Class
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/contact/" className="explore-btn placement-hero-btn">
              Talk to a Career Advisor
            </a>
          </div>
          <div className="placement-hero-rating">
            <RatingStars />
            <span className="placement-hero-rating-score">4.3</span>
            <span className="placement-hero-rating-text">
              850+ Google reviews across all centres
            </span>
          </div>
        </div>

        <div className="placement-hero-visual">
          <img
            src="/images/HomePage/banner.webp"
            alt="Infinitech students celebrating placement success"
            className="placement-hero-image"
            width={584}
            height={466}
          />
          <span className="placement-hero-fade placement-hero-fade-left" aria-hidden="true" />
          <span className="placement-hero-fade placement-hero-fade-top" aria-hidden="true" />
          <span className="placement-hero-fade placement-hero-fade-bottom" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
