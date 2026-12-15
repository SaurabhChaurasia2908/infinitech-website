"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

function shouldEnableLenis() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  // Prefer native touch scrolling on phones/tablets.
  if (window.matchMedia("(pointer: coarse)").matches) {
    return false;
  }
  return true;
}

export default function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!shouldEnableLenis()) return;

    const lenis = new Lenis({
      autoRaf: true,
      // Lower lerp = silkier inertia (premium desktop feel).
      lerp: 0.07,
      wheelMultiplier: 0.82,
      touchMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
      // Soft ease for in-page anchors and programmatic scroll.
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      anchors: {
        offset: 90,
      },
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      prevent: (node) => {
        if (!(node instanceof HTMLElement)) return false;
        return Boolean(
          node.closest(
            "[data-lenis-prevent], .site-nav-drawer, .audience-grid, .swiper, .swiper-wrapper",
          ),
        );
      },
    });

    document.documentElement.classList.add("lenis-smooth");

    lenisRef.current = lenis;
    (
      window as Window & {
        __lenis?: Lenis;
      }
    ).__lenis = lenis;

    const emitScroll = () => {
      window.dispatchEvent(new Event("lenis-scroll"));
    };
    lenis.on("scroll", emitScroll);

    return () => {
      lenis.off("scroll", emitScroll);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("lenis-smooth");
      delete (window as Window & { __lenis?: Lenis }).__lenis;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
