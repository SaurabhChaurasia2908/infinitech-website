"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const COURSES = [
  {
    label: "Full Stack",
    subtitle: "Frontend, Backend, Database",
    href: "/courses/fullstack/",
    image: "/images/HomePage/node_homepage.webp",
  },
  {
    label: "Full Stack MERN",
    subtitle: "React, Node, MongoDB",
    href: "/courses/mern/",
    image: "/images/HomePage/react_homepage.webp",
  },
  {
    label: "Full Stack MEAN",
    subtitle: "Angular, Node, MongoDB",
    href: "/courses/mean/",
    image: "/images/HomePage/angular7_homepage.webp",
  },
  {
    label: "Python",
    subtitle: "Automation, Excel, APIs",
    href: "/courses/python/",
    image: "/images/HomePage/python.webp",
  },
  {
    label: "React JS",
    subtitle: "Hooks, Router, APIs",
    href: "/courses/react/",
    image: "/images/HomePage/react_homepage.webp",
  },
  {
    label: "Angular",
    subtitle: "TypeScript, RxJS, SPA",
    href: "/courses/angular/",
    image: "/images/HomePage/angular7_homepage.webp",
  },
  {
    label: "JS",
    subtitle: "ES6+, Async, DOM",
    href: "/courses/advjs/",
    image: "/images/HomePage/js_homepage.webp",
  },
  {
    label: "AWS / DevOps",
    subtitle: "EC2, S3, IAM, Lambda",
    href: "/courses/aws/",
    image: "/images/HomePage/aws_homepage.webp",
  },
  {
    label: "Node.js",
    subtitle: "Express, MongoDB, APIs",
    href: "/courses/node/",
    image: "/images/HomePage/node_homepage.webp",
  },
  {
    label: "UI / UX Design",
    subtitle: "Figma, Wireframing, Prototyping",
    href: "/courses/ux/",
    image: "/images/HomePage/ux_homepage.webp",
  },
];

const LINKS = [
  { href: "/about/", label: "About Us", match: "/about" },
  { href: "/placement/", label: "Placement", match: "/placement" },
];

function isActivePath(pathname: string, match: string | null) {
  if (!match) return false;
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (match === "/") return normalized === "/";
  return normalized === match || normalized.startsWith(`${match}/`);
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [coursesDismissed, setCoursesDismissed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);
  const scrolledRef = useRef(false);
  const hiddenRef = useRef(false);
  const mobileOpenRef = useRef(false);

  const homeActive = isActivePath(pathname, "/");

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setMobileCoursesOpen(false);
    setCoursesOpen(false);
    hiddenRef.current = false;
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    hiddenRef.current = false;
    setHidden(false);
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  useEffect(() => {
    lastScrollY.current = window.scrollY || document.documentElement.scrollTop;

    const applyScrolled = (next: boolean) => {
      if (scrolledRef.current === next) return;
      scrolledRef.current = next;
      setScrolled(next);
    };

    const applyHidden = (next: boolean) => {
      if (hiddenRef.current === next) return;
      hiddenRef.current = next;
      setHidden(next);
    };

    const update = () => {
      const currentY = window.scrollY || document.documentElement.scrollTop;
      const delta = currentY - lastScrollY.current;

      applyScrolled(currentY > 8);

      // Cloudesign-style: hide on scroll down, show on scroll up.
      // Near the top always stay visible. Ignore small Lenis deltas to avoid flicker.
      if (mobileOpenRef.current || currentY < 80) {
        applyHidden(false);
      } else if (Math.abs(delta) >= 10) {
        if (delta > 0) {
          applyHidden(true);
          setCoursesOpen(false);
        } else {
          applyHidden(false);
        }
      }

      lastScrollY.current = currentY <= 0 ? 0 : currentY;
      ticking.current = false;
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("lenis-scroll", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("lenis-scroll", onScroll);
    };
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileCoursesOpen(false);
  };

  return (
    <>
      <div className="site-header-spacer" aria-hidden="true" />
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${
          hidden ? " is-hidden" : ""
        }`}
      >
        <div className="site-header-inner page-gutter">
          <Link href="/" className="site-header-logo">
            <img
              src="/images/HomePage/infinitechLogo.svg"
              alt="Infinitech"
              className="site-header-logo-img"
              width={160}
              height={40}
              decoding="async"
              fetchPriority="low"
            />
          </Link>

          <nav className="site-header-nav" aria-label="Primary">
            <Link
              href="/"
              className={`nav-link${homeActive ? " is-active" : ""}`}
            >
              Home
            </Link>
            <div
              className={`site-header-courses${
                coursesDismissed ? " is-dismissed" : ""
              }`}
              onMouseLeave={() => {
                setCoursesOpen(false);
                setCoursesDismissed(false);
              }}
            >
              <button
                type="button"
                className="nav-link nav-link-btn site-header-courses-btn"
                aria-expanded={coursesOpen}
                aria-haspopup="true"
                onClick={() => {
                  setCoursesDismissed(false);
                  setCoursesOpen((value) => !value);
                }}
                onBlur={(event) => {
                  const next = event.relatedTarget as Node | null;
                  if (!event.currentTarget.parentElement?.contains(next)) {
                    setCoursesOpen(false);
                  }
                }}
              >
                Courses
                <ChevronDown
                  className={`site-header-chevron${
                    coursesOpen ? " is-open" : ""
                  }`}
                />
              </button>
              <div
                className={`site-nav-courses-dropdown${
                  coursesOpen ? " is-open" : ""
                }`}
              >
                <div className="site-nav-courses-panel">
                  <div className="site-nav-courses-grid">
                    {COURSES.map((course) => (
                      <Link
                        key={course.label}
                        href={course.href}
                        className="site-nav-courses-link"
                        onClick={(event) => {
                          event.currentTarget.blur();
                          setCoursesOpen(false);
                          setCoursesDismissed(true);
                        }}
                      >
                        <img
                          src={course.image}
                          alt={course.label}
                          className="site-nav-courses-thumb"
                          loading="lazy"
                        />
                        <span className="site-nav-courses-meta">
                          <span className="site-nav-courses-title">
                            {course.label}
                          </span>
                          <span className="site-nav-courses-sub">
                            {course.subtitle}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="site-nav-courses-footer">
                    <span>Not sure which course fits you?</span>
                    <Link
                      href="/contact/"
                      className="site-nav-courses-footer-cta"
                      onClick={(event) => {
                        event.currentTarget.blur();
                        setCoursesOpen(false);
                        setCoursesDismissed(true);
                      }}
                    >
                      Book Free Demo
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {LINKS.map((link) => {
              const active = isActivePath(pathname, link.match);
              if (link.href.startsWith("/") && !link.href.startsWith("/#")) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`nav-link${active ? " is-active" : ""}`}
                  >
                    {link.label}
                  </Link>
                );
              }
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`nav-link${active ? " is-active" : ""}`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <Link href="/contact/" className="demo-btn site-header-cta">
            Book Free Demo Class
          </Link>

          <button
            type="button"
            className="site-nav-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      <div
        className={`site-nav-backdrop lg:hidden${mobileOpen ? " is-open" : ""}`}
        aria-hidden={!mobileOpen}
        onClick={closeMobile}
      />

      <div
        className={`site-nav-drawer lg:hidden${mobileOpen ? " is-open" : ""}`}
        aria-hidden={!mobileOpen}
        data-lenis-prevent
      >
        <div className="site-nav-drawer-top">
          <Link href="/" onClick={closeMobile} className="site-header-logo">
            <img
              src="/images/HomePage/infinitechLogo.svg"
              alt="Infinitech"
              className="site-header-logo-img"
              width={160}
              height={40}
              decoding="async"
              fetchPriority="low"
            />
          </Link>
          <button
            type="button"
            className="site-nav-toggle"
            aria-label="Close menu"
            onClick={closeMobile}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="site-nav-drawer-inner">
          <nav className="site-nav-drawer-links" aria-label="Mobile navigation">
            <Link
              href="/"
              className={`nav-link${homeActive ? " is-active" : ""}`}
              onClick={closeMobile}
            >
              Home
            </Link>

            <button
              type="button"
              className="nav-link nav-link-btn site-nav-drawer-courses-btn"
              aria-expanded={mobileCoursesOpen}
              onClick={() => setMobileCoursesOpen((value) => !value)}
            >
              Courses
              <ChevronDown
                className={`site-header-chevron${
                  mobileCoursesOpen ? " is-open" : ""
                }`}
              />
            </button>
            <div
              className={`site-nav-drawer-courses${
                mobileCoursesOpen ? " is-open" : ""
              }`}
            >
              {COURSES.map((course) => (
                <Link
                  key={course.label}
                  href={course.href}
                  className="site-nav-drawer-sublink"
                  onClick={closeMobile}
                >
                  {course.label}
                </Link>
              ))}
            </div>

            {LINKS.map((link) => {
              const active = isActivePath(pathname, link.match);
              if (link.href.startsWith("/") && !link.href.startsWith("/#")) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`nav-link${active ? " is-active" : ""}`}
                    onClick={closeMobile}
                  >
                    {link.label}
                  </Link>
                );
              }
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`nav-link${active ? " is-active" : ""}`}
                  onClick={closeMobile}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <Link
            href="/contact/"
            onClick={closeMobile}
            className="demo-btn site-nav-drawer-cta inline-flex"
          >
            Book Free Demo Class
          </Link>
        </div>
      </div>
    </>
  );
}
