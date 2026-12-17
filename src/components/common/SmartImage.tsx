import React from "react";

type SmartImageProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  "loading" | "fetchPriority" | "srcSet" | "sizes"
> & {
  src: string;
  alt: string;
  /** LCP image only — one per page. Triggers React/Next preload. */
  priority?: boolean;
  /** Display width hint for srcset (`(max-width: 768px) 92vw, 640px`). */
  sizes?: string;
  /** Extra widths to look for beside the source (`homepageBanner-480.webp`). */
  responsiveWidths?: number[];
};

function buildSrcSet(src: string, widths: number[]): string | undefined {
  if (!src.endsWith(".webp") || widths.length === 0) return undefined;

  const ext = ".webp";
  const base = src.slice(0, -ext.length);
  const candidates = widths
    .map((width) => `${base}-${width}${ext} ${width}w`)
    .concat([src]);

  // Deduplicate if the full asset was already listed.
  return Array.from(new Set(candidates)).join(", ");
}

/**
 * Static-export friendly image helper.
 * Non-priority images use loading="lazy" so React SSR does not emit
 * `<link rel="preload" as="image">` for every icon on the page.
 */
export default function SmartImage({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 768px) 92vw, (max-width: 1200px) 50vw, 640px",
  responsiveWidths = [480, 768],
  decoding = "async",
  ...rest
}: SmartImageProps) {
  const srcSet = buildSrcSet(src, responsiveWidths);

  if (priority) {
    return (
      <img
        src={src}
        alt={alt}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        fetchPriority="high"
        decoding={decoding}
        {...rest}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      loading="lazy"
      decoding={decoding}
      fetchPriority="low"
      {...rest}
    />
  );
}
