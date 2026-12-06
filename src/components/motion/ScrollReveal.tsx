"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

const TARGET_SELECTORS = [
  "main > section",
  ".resources-card",
  ".audience-card",
  ".why-card",
  ".faq-item",
  ".faq-cta-card",
  ".placement-stat-item",
  ".training-step-card",
  ".placement-cell-card",
  ".testimonials-card",
  ".batch-row",
  ".launchpad-approach-card",
  ".journey-card",
  ".course-overview-tool-card",
  ".programmes-card",
  ".empower-panel",
].join(", ");

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function ScrollReveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const root = document.documentElement;

    if (prefersReducedMotion()) {
      root.classList.remove("motion-ready");
      return;
    }

    root.classList.add("motion-ready");

    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(TARGET_SELECTORS),
    );

    if (!nodes.length) return;

    const staggerGroups = new WeakMap<Element, number>();
    const clearWillChange = (el: HTMLElement) => {
      window.setTimeout(() => {
        el.style.willChange = "auto";
      }, 700);
    };

    nodes.forEach((node) => {
      node.classList.add("reveal-target");
      node.classList.remove("is-revealed");
      node.style.willChange = "";

      const parent = node.parentElement;
      if (!parent) return;
      const index = staggerGroups.get(parent) ?? 0;
      staggerGroups.set(parent, index + 1);
      node.style.setProperty(
        "--reveal-delay",
        `${Math.min(index * 70, 280)}ms`,
      );
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("is-revealed");
          clearWillChange(el);
          observer.unobserve(el);
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.12,
      },
    );

    // Batch reads to avoid layout thrash, then reveal above-the-fold immediately.
    const viewportBottom = window.innerHeight * 0.92;
    const rects = nodes.map((node) => node.getBoundingClientRect());

    nodes.forEach((node, index) => {
      const rect = rects[index];
      if (rect.top < viewportBottom && rect.bottom > 0) {
        node.classList.add("is-revealed");
        clearWillChange(node);
      } else {
        observer.observe(node);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
