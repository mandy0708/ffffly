import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85],
  },
  async rewrites() {
    return [{ source: "/ycard", destination: "/metacircle-businesscard.html" }];
  },
};

export default nextConfig;
