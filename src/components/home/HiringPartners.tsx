"use client";

import { useEffect, useRef } from "react";
import CompanyLink, {
  getCompanyLink,
} from "@/components/placement/companyLinks";

const PARTNERS = [
  { src: "/images/HomePage/tata.svg", alt: "TCS" },
  { src: "/images/HomePage/infosys.svg", alt: "Infosys" },
  { src: "/images/HomePage/wipro.svg", alt: "Wipro" },
  { src: "/images/HomePage/capgemini.svg", alt: "Capgemini" },
  { src: "/images/HomePage/tecjMahendra.svg", alt: "Tech Mahindra" },
  { src: "/images/HomePage/congnizent.svg", alt: "Cognizant" },
];

function LogoCard({
  partner,
  duplicate,
}: {
  partner: (typeof PARTNERS)[number];
  duplicate: boolean;
}) {
  const tabIndex = duplicate ? -1 : undefined;

  if (partner.alt === "TCS") {
    const logo = (
      <img
        src={partner.src}
        alt={partner.alt}
        className="h-[74px] w-[168px] shrink-0 object-contain"
        loading="lazy"
        decoding="async"
      />
    );
    if (!getCompanyLink(partner.alt)) return logo;
    return (
      <CompanyLink
        company={partner.alt}
        className="flex shrink-0"
        tabIndex={tabIndex}
      >
        {logo}
      </CompanyLink>
    );
  }

  return (
    <CompanyLink
      company={partner.alt}
      tabIndex={tabIndex}
      className="flex h-[74px] w-[168px] shrink-0 items-center justify-center rounded-2xl border border-[#F0E7DC] bg-white px-4 shadow-[0_8px_24px_rgba(28,28,28,0.04)]"
    >
      <img
        src={partner.src}
        alt={partner.alt}
        className="max-h-9 w-auto max-w-full object-contain"
        loading="lazy"
        decoding="async"
      />
    </CompanyLink>
  );
}

export default function HiringPartners() {
  const loops = [0, 1];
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
    <section id="placement" className="flex flex-col bg-[#FFFDFB] py-8 sm:py-12">
      <h2 className="hire-title page-gutter">
        Our Students Get Placed In Top{" "}
        <span className="hire-title-accent">Companies</span>
      </h2>
      <div className="relative mt-10">
        <div className="overflow-hidden">
          <div ref={marqueeRef} className="logo-marquee">
            {loops.map((loop) => (
              <div
                key={loop}
                className="logo-marquee-group"
                aria-hidden={loop === 1}
              >
                {PARTNERS.map((partner) => (
                  <LogoCard
                    key={`${partner.alt}-${loop}`}
                    partner={partner}
                    duplicate={loop === 1}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="marquee-edge marquee-edge-left" aria-hidden="true" />
        <div className="marquee-edge marquee-edge-right" aria-hidden="true" />
      </div>
    </section>
  );
}
