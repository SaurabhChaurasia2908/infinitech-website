"use client";

/**
 * Page shell without an entrance fade so the first paint is visible.
 * ScrollReveal still animates later sections as they enter view.
 */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
