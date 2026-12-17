import { ArrowRight } from "lucide-react";
import GoogleRatingLink from "@/components/common/GoogleRatingLink";
import SmartImage from "@/components/common/SmartImage";
import type { CoursePageContent } from "./types";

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
          <GoogleRatingLink
            className="course-hero-rating hover:underline"
            scoreClassName="course-hero-rating-score"
            textClassName="course-hero-rating-text"
            starVariant="hero"
          />
        </div>

        <div className="course-hero-visual">
          <SmartImage
            src={hero.image}
            alt={hero.imageAlt}
            className="course-hero-image"
            width={584}
            height={466}
            priority
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 70vw, 584px"
          />
        </div>
      </div>
    </section>
  );
}
