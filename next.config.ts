import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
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

