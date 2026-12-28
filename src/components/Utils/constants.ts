export const SITE_NAME = "Infinitech";

const LOCAL_SITE = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/?$/i;

/** Live site until a custom domain is configured via NEXT_PUBLIC_SITE_URL. */
export const LIVE_SITE_URL = "https://infinitech-website-sigma.vercel.app";

function normalizeSiteUrl(value: string): string {
  return value.trim().replace(/\/+$/, "");
}

function withHttps(hostOrUrl: string): string {
  const value = hostOrUrl.trim();
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

/**
 * Public absolute origin used in sitemap, robots, and canonical URLs.
 * A localhost NEXT_PUBLIC_SITE_URL is ignored on Vercel so production
 * builds use the live domain instead of http://localhost:3000.
 */
function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && !LOCAL_SITE.test(configured)) {
    return normalizeSiteUrl(configured);
  }

  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercelHost) {
    return normalizeSiteUrl(withHttps(vercelHost));
  }

  if (process.env.NODE_ENV === "production") {
    return LIVE_SITE_URL;
  }

  return normalizeSiteUrl(configured || "http://localhost:3000");
}

export const SITE_URL = resolveSiteUrl();
export const ALLOWED_ROUTES = [
  "/",
  "/about",
  "/contact",
  "/meet-jigar",
  "/placement",
  "/privacy",
  "/terms",
  "/courses/python",
  "/courses/react",
  "/courses/angular",
  "/courses/advjs",
  "/courses/aws",
  "/courses/node",
  "/courses/ux",
  "/courses/fullstack",
  "/courses/mern",
  "/courses/mean",
  "/thankyou",
  "/404",
];
