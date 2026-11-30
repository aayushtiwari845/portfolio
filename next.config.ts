import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [{ source: "/", destination: "/swarm/index.html" }];
  },
};

export default nextConfig;
