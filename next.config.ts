import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // The installed admin app's service worker must always be fresh.
        source: "/admin-sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
        ],
      },
    ];
  },
  experimental: {
    // Delivery notes carry a signature image, which can exceed the 1 MB default.
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
};

export default nextConfig;
