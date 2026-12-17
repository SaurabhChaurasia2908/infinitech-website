/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static export for S3 + CloudFront
  // Security headers live in vercel.json (next.config headers are ignored with output: "export").

  images: {
    unoptimized: true, // required for static export
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  trailingSlash: true,
  crossOrigin: "anonymous",
  compress: true,
  productionBrowserSourceMaps: false,
  optimizeFonts: true,
  swcMinify: true,
  poweredByHeader: false,

  reactStrictMode: true,
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? {
            exclude: ["error", "warn"],
          }
        : false,
  },

  experimental: {
    esmExternals: "loose",
  },

  // Avoid custom splitChunks — it caused CSS files to be injected as <script>, which
  // throws MIME / console errors in the browser.
};

module.exports = nextConfig;
