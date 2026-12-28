"use client";

import { useEffect, useRef } from "react";
import CompanyLink from "./companyLinks";

type Partner =
  | { type: "image"; src: string; alt: string }
  | { type: "wordmark"; name: string; color: string; accent?: string };

const PARTNERS: Partner[] = [
  { type: "image", src: "/images/Placement/accenture.svg", alt: "Accenture" },
  {
    type: "image",
    src: "/images/HomePage/cloudesignlogo2.svg",
    alt: "Cloudesign",
  },
  { type: "image", src: "/images/Placement/tcs.webp", alt: "TCS" },
  { type: "image", src: "/images/Placement/infosys.webp", alt: "Infosys" },
  { type: "image", src: "/images/Placement/wipro.webp", alt: "Wipro" },
  { type: "image", src: "/images/Placement/capgemini.webp", alt: "Capgemini" },
  {
    type: "image",
    src: "/images/Placement/mahindra.webp",
    alt: "Tech Mahindra",
  },
  { type: "image", src: "/images/HomePage/congnizent.svg", alt: "Cognizant" },
  { type: "wordmark", name: "Vernost", color: "#1E3A8A" },
  { type: "wordmark", name: "Fiveonline", color: "#EA580C" },
  { type: "wordmark", name: "DMACQ", color: "#0F766E" },
  { type: "wordmark", name: "DEPT®", color: "#111827" },
  { type: "wordmark", name: "Choice TechLab", color: "#2563EB" },
  { type: "wordmark", name: "Webgyor", color: "#7C3AED" },
  { type: "wordmark", name: "Agribid", color: "#15803D" },
  { type: "wordmark", name: "Drishthi", color: "#0369A1" },
  { type: "wordmark", name: "Quantic Web", color: "#4338CA" },
  { type: "wordmark", name: "Property Big Book", color: "#B45309" },
  { type: "wordmark", name: "SRM Designs", color: "#BE123C" },
  { type: "wordmark", name: "Kwebmaker", color: "#1D4ED8" },
  { type: "wordmark", name: "Clover Infotech", color: "#047857" },
  { type: "wordmark", name: "Citadel Global", color: "#1E293B" },
  { type: "wordmark", name: "Techiebears", color: "#D97706" },
  { type: "wordmark", name: "Markwebtech", color: "#0284C7" },
];

const MARQUEE_LOOPS = [0, 1];

function PartnerContent({ partner }: { partner: Partner }) {
  if (partner.type === "image") {
    return (
      <img
        src={partner.src}
        alt={partner.alt}
        className="placement-companies-logo"
        width={116}
        height={32}
        loading="lazy"
        decoding="async"
      />
    );
  }
  return (
    <span
      className="placement-companies-wordmark"
      style={{ color: partner.color }}
    >
      {partner.name}
    </span>
  );
}

function partnerName(partner: Partner) {
  return partner.type === "image" ? partner.alt : partner.name;
}

function LogoCard({ partner }: { partner: Partner }) {
  return (
    <CompanyLink
      company={partnerName(partner)}
      className="placement-companies-card"
    >
      <PartnerContent partner={partner} />
    </CompanyLink>
  );
}

function MarqueeCard({
  partner,
  duplicate,
}: {
  partner: Partner;
  duplicate: boolean;
}) {
  return (
    <CompanyLink
      company={partnerName(partner)}
      className="placement-companies-marquee-card"
      tabIndex={duplicate ? -1 : undefined}
    >
      <PartnerContent partner={partner} />
    </CompanyLink>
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
        {PARTNERS.map((partner) => (
          <LogoCard
            key={partner.type === "image" ? partner.alt : partner.name}
            partner={partner}
          />
        ))}
      </div>

      <div
        className="placement-companies-marquee-wrap"
        aria-label="Hiring partners"
      >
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
                    key={`${partner.type === "image" ? partner.alt : partner.name}-${loop}`}
                    partner={partner}
                    duplicate={loop === 1}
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
