import { ArrowRight } from "lucide-react";
import GoogleRatingLink from "@/components/common/GoogleRatingLink";
import SmartImage from "@/components/common/SmartImage";

export default function PlacementHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="page-gutter placement-hero-banner">
        <div className="placement-hero-stack">
          <h1 className="placement-hero-title">
            IT Training with{" "}
            <span className="placement-hero-title-accent">
              Placement Support
            </span>{" "}
            in Mumbai
          </h1>
          <p className="placement-hero-copy">
            Infinitech Training Institute has trained students since 2018.
            Turning learning into careers. Placement support starts after the
            internship and project work are complete.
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
          <GoogleRatingLink
            className="placement-hero-rating hover:underline"
            scoreClassName="placement-hero-rating-score"
            textClassName="placement-hero-rating-text"
            starVariant="hero"
          />
        </div>

        <div className="placement-hero-visual">
          <SmartImage
            src="/images/HomePage/banner.webp"
            alt="Infinitech students celebrating placement success"
            className="placement-hero-image"
            width={584}
            height={466}
            priority
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 70vw, 584px"
          />
          <span className="placement-hero-fade placement-hero-fade-left" aria-hidden="true" />
          <span className="placement-hero-fade placement-hero-fade-top" aria-hidden="true" />
          <span className="placement-hero-fade placement-hero-fade-bottom" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
