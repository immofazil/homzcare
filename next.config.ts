import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "ais-dev-xcrovhlzjvuown2vkgv6m7-297566987209.europe-west2.run.app",
    "ais-pre-xcrovhlzjvuown2vkgv6m7-297566987209.europe-west2.run.app",
    "*.run.app",
  ],
  images: {
    remotePatterns: [],
  },
  experimental: {
    optimizePackageImports: [
      "react-icons",
      "react-icons/hi",
      "react-icons/hi2",
      "react-icons/fi",
      "react-icons/bi",
      "react-icons/fa6",
    ],
  },
  async redirects() {
    return [
      {
        source: "/areas",
        destination: "/areas-we-serve",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

