import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/thrivvrs",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about-thrivvrs",
        destination: "/about-thrivvrs-2",
        permanent: true,
      },
      {
        source: "/what-we-do",
        destination: "/ai-innovation-studio",
        permanent: true,
      },
      {
        source: "/programs",
        destination: "/responsible-ai-and-digital-inclusion-program",
        permanent: true,
      },
      {
        source: "/solutions",
        destination: "/solution-ai-innovation-studio",
        permanent: true,
      },
      {
        source: "/resources",
        destination: "/resources-ai-innovation-studio",
        permanent: true,
      },
      {
        source: "/discovery-call",
        destination: "/contact-thrivvrs",
        permanent: true,
      },
      {
        source: "/get-involved-in-the-program",
        destination: "/responsible-ai-and-digital-inclusion-program",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
