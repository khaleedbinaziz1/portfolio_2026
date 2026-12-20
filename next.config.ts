import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: { ignoreDuringBuilds: true },
  experimental: {
    optimizePackageImports: ['framer-motion', 'react-icons'],
  },
  // Off-topic for a site that sells Mac apps: still reachable, but kept out of search results.
  async headers() {
    return ['/resources/:path*', '/resources', '/case-studies/:path*', '/hire', '/omnilevel/:path*'].map((source) => ({
      source,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
    }));
  },
};

export default nextConfig;
