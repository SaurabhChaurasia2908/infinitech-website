import { ArrowRight } from "lucide-react";
import GoogleRatingLink from "@/components/common/GoogleRatingLink";
import SmartImage from "@/components/common/SmartImage";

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
          <GoogleRatingLink
            className="about-hero-rating hover:underline"
            scoreClassName="font-semibold text-[#1C2430]"
          />
        </div>

        <div className="about-hero-visual relative">
          <SmartImage
            src="/images/Aboutus/abouUsBanner.webp"
            alt="Infinitech trainers and students together at the institute"
            className="about-hero-image"
            width={584}
            height={466}
            priority
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 70vw, 584px"
          />
          <span className="about-hero-fade" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
