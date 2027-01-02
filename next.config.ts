import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "pappyneedles.co.uk",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "pappyneedles.co.uk",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;