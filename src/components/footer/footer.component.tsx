import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { SITE_NAME } from "@/components/Utils/constants";
import { SEO_CONFIG } from "@/lib/seo";

const COURSES = [
  { label: "Full Stack Development", href: "/contact/" },
  { label: "Python Development", href: "/courses/python/" },
  { label: "React JS", href: "/courses/react/" },
  { label: "Angular", href: "/courses/angular/" },
  { label: "Advanced JavaScript", href: "/courses/advjs/" },
  { label: "AWS Cloud", href: "/courses/aws/" },
  { label: "Node.js", href: "/courses/node/" },
  { label: "UI/UX Design", href: "/courses/ux/" },
];

const COMPANY = [
  { label: "About Us", href: "/about/" },
  { label: "Contact Us", href: "/contact/" },
  { label: "Our Trainers", href: "/about/" },
  { label: "Placements", href: "/placement/" },
  { label: "Blog", href: "/blog/" },
];

const SUPPORT = ["FAQ", "Student Login", "Privacy Policy", "Terms of Use"];

function FooterLogo() {
  return (
    <a href="/" className="site-footer-logo-lockup" aria-label={SITE_NAME}>
      <img
        src="/images/HomePage/footerInfinitexh.webp"
        alt={SITE_NAME}
        className="site-footer-logo"
      />
    </a>
  );
}

export default function FooterComponent() {
  return (
    <footer id="about" className="site-footer page-gutter">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <FooterLogo />
            <p className="site-footer-brand-copy">
              India&apos;s most career-focused IT training institute.
              Transforming beginners into job-ready developers since 2018.
            </p>
          </div>

          <div className="site-footer-col">
            <h3 className="site-footer-heading">Courses</h3>
            <ul className="site-footer-links">
              {COURSES.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer-col">
            <h3 className="site-footer-heading">Company</h3>
            <ul className="site-footer-links">
              {COMPANY.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer-col">
            <h3 className="site-footer-heading">Support</h3>
            <ul className="site-footer-links">
              {SUPPORT.map((item) => (
                <li key={item}>
                  <a href="/contact/">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer-col site-footer-col-contact">
            <h3 className="site-footer-heading">Contact Us</h3>
            <ul className="site-footer-contact">
              <li>
                <Mail className="site-footer-contact-icon" strokeWidth={1.5} />
                <a href="mailto:phpenquiry@gmail.com">phpenquiry@gmail.com</a>
              </li>
              <li>
                <Phone className="site-footer-contact-icon" strokeWidth={1.5} />
                <a href="tel:+919619404202">+91 9619 404 202</a>
              </li>
              <li>
                <MapPin
                  className="site-footer-contact-icon"
                  strokeWidth={1.5}
                />
                <span>Mulund West, Mumbai</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>
            Copyright @ {new Date().getFullYear()} {SITE_NAME}, All rights
            reserved.{" "}
            <span className="sr-only">
              Last updated{" "}
              <time dateTime={SEO_CONFIG.lastUpdated}>
                {SEO_CONFIG.lastUpdated}
              </time>
            </span>
          </p>
          <div className="site-footer-social">
            <a
              href={SEO_CONFIG.socialLinks.facebook || "#"}
              aria-label="Facebook"
              rel={SEO_CONFIG.socialLinks.facebook ? "noopener noreferrer" : undefined}
              target={SEO_CONFIG.socialLinks.facebook ? "_blank" : undefined}
            >
              <Facebook className="site-footer-social-icon" strokeWidth={1.5} />
            </a>
            <a
              href={SEO_CONFIG.socialLinks.instagram || "#"}
              aria-label="Instagram"
              rel={SEO_CONFIG.socialLinks.instagram ? "noopener noreferrer" : undefined}
              target={SEO_CONFIG.socialLinks.instagram ? "_blank" : undefined}
            >
              <Instagram className="site-footer-social-icon" strokeWidth={1.5} />
            </a>
            <a
              href={SEO_CONFIG.socialLinks.twitter || "#"}
              aria-label="Twitter"
              rel={SEO_CONFIG.socialLinks.twitter ? "noopener noreferrer" : undefined}
              target={SEO_CONFIG.socialLinks.twitter ? "_blank" : undefined}
            >
              <Twitter className="site-footer-social-icon" strokeWidth={1.5} />
            </a>
            <a
              href={SEO_CONFIG.socialLinks.linkedin || "#"}
              aria-label="LinkedIn"
              rel={SEO_CONFIG.socialLinks.linkedin ? "noopener noreferrer" : undefined}
              target={SEO_CONFIG.socialLinks.linkedin ? "_blank" : undefined}
            >
              <Linkedin className="site-footer-social-icon" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
