import type { CoursePageContent } from "./types";

function CtaArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="course-footer-cta-arrow"
    >
      <path
        d="M18.5 12H5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F8F9FA"
      />
      <path
        d="M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F8F9FA"
      />
    </svg>
  );
}

export default function CourseFooterCta({
  footerCta,
}: {
  footerCta: CoursePageContent["footerCta"];
}) {
  return (
    <section className="course-footer-cta page-gutter">
      <div className="course-footer-cta-card">
        <div className="course-footer-cta-copy">
          <h2 className="course-footer-cta-title">
            {footerCta.titleBefore}{" "}
            <span className="course-footer-cta-title-accent">
              {footerCta.titleAccent}
            </span>{" "}
            {footerCta.titleAfter}
          </h2>
          <p className="course-footer-cta-body">{footerCta.body}</p>
          <div className="course-footer-cta-actions">
            <a
              href="/contact/"
              className="course-footer-cta-btn course-footer-cta-btn-primary"
            >
              {footerCta.primaryLabel}
              <CtaArrowIcon />
            </a>
            <a
              href="/contact/"
              className="course-footer-cta-btn course-footer-cta-btn-secondary"
            >
              Talk To An Advisor - Free
              <CtaArrowIcon />
            </a>
          </div>
        </div>
        <img
          src={footerCta.image}
          alt={footerCta.imageAlt}
          className="course-footer-cta-image"
          width={392}
          height={292}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
