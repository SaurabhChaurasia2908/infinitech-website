import { Star } from "lucide-react";
import { SEO_CONFIG } from "@/lib/seo";

type GoogleRatingLinkProps = {
  className: string;
  scoreClassName?: string;
  textClassName?: string;
  /** Use course/placement star markup that matches existing SCSS. */
  starVariant?: "default" | "hero";
};

function DefaultStars() {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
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
            style={{ width: index < 4 ? "100%" : index === 4 && prefix === "course" ? "50%" : "30%" }}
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
      className={className}
      aria-label={`${SEO_CONFIG.rating.ratingValue} out of 5 on Google — ${SEO_CONFIG.rating.label}`}
    >
      {starVariant === "hero" && prefix ? (
        <HeroStars prefix={prefix} />
      ) : (
        <DefaultStars />
      )}
      <span className={scoreClassName}>{SEO_CONFIG.rating.ratingValue}</span>
      <span className={textClassName}>{SEO_CONFIG.rating.label}</span>
    </a>
  );
}
