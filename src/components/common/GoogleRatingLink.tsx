import { Star } from "lucide-react";
import { SEO_CONFIG } from "@/lib/seo";

type GoogleRatingLinkProps = {
  className: string;
  scoreClassName?: string;
  textClassName?: string;
  /** Use course/placement star markup that matches existing SCSS. */
  starVariant?: "default" | "hero";
};

const RATING = Number(SEO_CONFIG.rating.ratingValue);

function starFillWidth(index: number) {
  const fill = Math.max(0, Math.min(1, RATING - index));
  return `${fill * 100}%`;
}

function DefaultStars() {
  return (
    <span className="google-rating-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <span key={index} className="google-rating-star">
          <Star
            className="google-rating-star-base"
            fill="currentColor"
          />
          <span
            className="google-rating-star-fill"
            style={{ width: starFillWidth(index) }}
          >
            <Star fill="currentColor" />
          </span>
        </span>
      ))}
    </span>
  );
}

function HeroStars({ prefix }: { prefix: "course" | "placement" }) {
  return (
    <span className={`${prefix}-hero-stars`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <span key={index} className={`${prefix}-hero-star`}>
          <Star className={`${prefix}-hero-star-base`} fill="currentColor" />
          <span
            className={`${prefix}-hero-star-fill`}
            style={{ width: starFillWidth(index) }}
          >
            <Star fill="currentColor" />
          </span>
        </span>
      ))}
    </span>
  );
}

export default function GoogleRatingLink({
  className,
  scoreClassName,
  textClassName,
  starVariant = "default",
}: GoogleRatingLinkProps) {
  const prefix = className.includes("placement")
    ? "placement"
    : className.includes("course")
      ? "course"
      : null;

  return (
    <a
      href={SEO_CONFIG.rating.googleReviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`google-rating-link ${className}`}
      aria-label={`${SEO_CONFIG.rating.ratingValue} out of 5 on Google — ${SEO_CONFIG.rating.label}`}
    >
      {starVariant === "hero" && prefix ? (
        <HeroStars prefix={prefix} />
      ) : (
        <DefaultStars />
      )}
      <span className={`google-rating-score ${scoreClassName ?? ""}`.trim()}>
        {SEO_CONFIG.rating.ratingValue}
      </span>
      <span className={`google-rating-text ${textClassName ?? ""}`.trim()}>
        {SEO_CONFIG.rating.label}
      </span>
    </a>
  );
}
