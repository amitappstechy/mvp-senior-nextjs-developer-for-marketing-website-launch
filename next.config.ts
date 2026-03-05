import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const ANALYZE = process.env.ANALYZE === "true";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-XSS-Protection",
    value: "1; mode=block",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      // Add your image CDN or CMS hostname(s) here, e.g.:
      // { protocol: "https", hostname: "images.ctfassets.net" },
      // { protocol: "https", hostname: "res.cloudinary.com" },
      {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
    // Adjust deviceSizes to match the breakpoints used in Tailwind config
    deviceSizes: [375, 640, 768, 1024, 1280, 1440, 1920],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },

  async redirects() {
    return [
      // Force apex domain — adjust direction to match Vercel domain config
      {
        source: "/www/:path*",
        destination: "/:path*",
        permanent: true,
      },
    ];
  },

  // Suppress hydration warnings caused by browser extensions in dev
  logging: {
    fetches: {
      fullUrl: process.env.NODE_ENV === "development",
    },
  },

  experimental: {
    // Opt in to the Next.js 14 TypeScript plugin for stricter type-checking
    // of server/client boundaries, dynamic params, and route handlers
    typedRoutes: true,
  },

  typescript: {
    // Fail production builds on TypeScript errors — no silent escapes
    ignoreBuildErrors: false,
  },

  eslint: {
    // Fail production builds on ESLint errors
    ignoreDuringBuilds: false,
  },
};

// Wrap with bundle analyser when ANALYZE=true — zero cost in production
// Usage: ANALYZE=true npm run build
const withBundleAnalyzer =
  ANALYZE
    ? // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("@next/bundle-analyzer")({ enabled: true })
    : (config: NextConfig) => config;

export default withBundleAnalyzer(nextConfig);