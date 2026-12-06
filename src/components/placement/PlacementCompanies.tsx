"use client";

import { useEffect, useRef } from "react";

const PARTNERS = [
  { src: "/images/Placement/tcs.webp", alt: "TCS" },
  { src: "/images/Placement/infosys.webp", alt: "Infosys" },
  { src: "/images/Placement/wipro.webp", alt: "Wipro" },
  { src: "/images/Placement/capgemini.webp", alt: "Capgemini" },
  { src: "/images/Placement/mahindra.webp", alt: "Tech Mahindra" },
  { src: "/images/HomePage/congnizent.svg", alt: "Cognizant" },
];

const ROWS = 4;
const MARQUEE_LOOPS = [0, 1];

function LogoCard({ partner }: { partner: (typeof PARTNERS)[number] }) {
  return (
    <div className="placement-companies-card">
      <img
        src={partner.src}
        alt={partner.alt}
        className="placement-companies-logo"
        width={116}
        height={32}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function MarqueeCard({ partner }: { partner: (typeof PARTNERS)[number] }) {
  return (
    <div className="placement-companies-marquee-card">
      <img
        src={partner.src}
        alt={partner.alt}
        className="placement-companies-logo"
        width={116}
        height={32}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

export default function PlacementCompanies() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = marqueeRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        node.classList.toggle("is-paused", !entry.isIntersecting);
      },
      { rootMargin: "80px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-placements-section">
      <h2 className="about-placements-title page-gutter">
        Our Students Get Placed In Top{" "}
        <span className="about-placements-title-accent">Companies</span>
      </h2>

      <div
        className="placement-companies-grid placement-companies-grid-desktop page-gutter"
        aria-label="Hiring partners"
      >
        {Array.from({ length: ROWS }, (_, row) =>
          PARTNERS.map((partner) => (
            <LogoCard key={`${partner.alt}-${row}`} partner={partner} />
          )),
        )}
      </div>

      <div className="placement-companies-marquee-wrap" aria-label="Hiring partners">
        <div className="overflow-hidden">
          <div ref={marqueeRef} className="placement-companies-marquee">
            {MARQUEE_LOOPS.map((loop) => (
              <div
                key={loop}
                className="placement-companies-marquee-group"
                aria-hidden={loop === 1}
              >
                {PARTNERS.map((partner) => (
                  <MarqueeCard
                    key={`${partner.alt}-${loop}`}
                    partner={partner}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div
          className="placement-companies-marquee-edge placement-companies-marquee-edge-left"
          aria-hidden="true"
        />
        <div
          className="placement-companies-marquee-edge placement-companies-marquee-edge-right"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
