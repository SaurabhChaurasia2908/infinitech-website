"use client";

import { useEffect, useRef } from "react";

/**
 * Runs an interval only while `target` is in (or near) the viewport.
 * Avoids React state churn during scroll when the section is offscreen.
 */
export function useVisibleInterval<T extends HTMLElement = HTMLElement>(
  callback: () => void,
  delayMs: number,
  enabled = true,
) {
  const targetRef = useRef<T | null>(null);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) return;

    const node = targetRef.current;
    if (!node) return;

    let timer: number | null = null;
    let visible = false;

    const start = () => {
      if (timer !== null) return;
      timer = window.setInterval(() => {
        callbackRef.current();
      }, delayMs);
    };

    const stop = () => {
      if (timer === null) return;
      window.clearInterval(timer);
      timer = null;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: "120px 0px" },
    );

    observer.observe(node);

    return () => {
      stop();
      observer.disconnect();
    };
  }, [delayMs, enabled]);

  return targetRef;
}
