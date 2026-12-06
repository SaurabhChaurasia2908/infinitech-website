/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static export for S3 + CloudFront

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

  webpack: (config, { isServer }) => {
    config.optimization.concatenateModules = true;
    config.optimization.minimize = true;

    if (!isServer) {
      config.optimization.chunkIds = "deterministic";
      config.optimization.moduleIds = "deterministic";
      config.optimization.runtimeChunk = "single";

      config.optimization.splitChunks = {
        chunks: "all",
        cacheGroups: {
          default: false,
          vendors: false,
          vendor: {
            name: "vendor",
            chunks: "all",
            test: /node_modules/,
            priority: 20,
            maxSize: 244000,
          },
          common: {
            name: "common",
            minChunks: 2,
            chunks: "all",
            priority: 10,
            reuseExistingChunk: true,
            maxSize: 244000,
          },
        },
      };
    }

    return config;
  },
};

module.exports = nextConfig;
