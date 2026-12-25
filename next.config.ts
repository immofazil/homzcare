import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  outputFileTracingRoot: process.cwd(),
  allowedDevOrigins: [
    "192.168.1.*",
    "ais-dev-xcrovhlzjvuown2vkgv6m7-297566987209.europe-west2.run.app",
    "ais-pre-xcrovhlzjvuown2vkgv6m7-297566987209.europe-west2.run.app",
    "*.run.app",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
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
  async headers() {
    const isProd = process.env.NODE_ENV === "production";
    const enableHttpsUpgrade =
      process.env.VERCEL === "1" || process.env.ENABLE_HTTPS_UPGRADE === "true";

    const baseHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
    ];

    if (!isProd) {
      return [
        {
          source: "/(.*)",
          headers: [
            ...baseHeaders,
            { key: "Strict-Transport-Security", value: "max-age=0" },
          ],
        },
      ];
    }

    const cspDirectives = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "frame-src 'self' https://www.google.com https://maps.google.com https://challenges.cloudflare.com",
      "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://www.googletagmanager.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ];

    if (enableHttpsUpgrade) {
      cspDirectives.push("upgrade-insecure-requests");
    }

    return [
      {
        source: "/(.*)",
        headers: [
          ...baseHeaders,
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "Content-Security-Policy", value: cspDirectives.join("; ") },
        ],
      },
    ];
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

