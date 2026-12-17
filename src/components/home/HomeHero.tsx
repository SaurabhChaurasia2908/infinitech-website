import { ArrowRight } from "lucide-react";
import GoogleRatingLink from "@/components/common/GoogleRatingLink";
import SmartImage from "@/components/common/SmartImage";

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
          <SmartImage
            src="/images/HomePage/homepageBanner.webp"
            alt="Infinitech student with a laptop and programming skills"
            className="hero-banner-image"
            width={640}
            height={606}
            priority
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 70vw, 640px"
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
          <GoogleRatingLink
            className="mt-6 inline-flex flex-wrap items-center gap-2 text-sm text-[#5E6772] hover:underline"
            scoreClassName="font-semibold text-[#1C2430]"
          />
        </div>
      </div>
    </section>
  );
}
