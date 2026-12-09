import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Delivery notes carry a signature image, which can exceed the 1 MB default.
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
};

export default nextConfig;
