import type { ReactNode } from "react";

/** Add each company's website URL here, e.g. "https://www.tcs.com". */
export const COMPANY_LINKS: Record<string, string> = {
  Accenture: "",
  Cloudesign: "",
  TCS: "",
  Infosys: "",
  Wipro: "",
  Capgemini: "",
  "Tech Mahindra": "",
  Cognizant: "",
  Vernost: "",
  Fiveonline: "",
  DMACQ: "",
  "DEPT®": "",
  "Choice TechLab": "",
  Webgyor: "",
  Agribid: "",
  Drishthi: "",
  "Quantic Web": "",
  "Property Big Book": "",
  "SRM Designs": "",
  Kwebmaker: "",
  "Clover Infotech": "",
  "Citadel Global": "",
  Techiebears: "",
  Markwebtech: "",
};

export function getCompanyLink(company: string) {
  return COMPANY_LINKS[company] ?? "";
}

/** Renders a link when the company has a URL, otherwise a plain element. */
export default function CompanyLink({
  company,
  href,
  className,
  fallback = "div",
  tabIndex,
  children,
}: {
  company: string;
  href?: string;
  className?: string;
  fallback?: "div" | "span";
  tabIndex?: number;
  children: ReactNode;
}) {
  const url = href || getCompanyLink(company);

  if (!url) {
    const Tag = fallback;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <a
      href={url}
      className={`company-link${className ? ` ${className}` : ""}`}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      title={`Visit ${company}`}
    >
      {children}
    </a>
  );
}
