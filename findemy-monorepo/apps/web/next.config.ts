import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // compile our workspace packages (they ship TypeScript source)
  transpilePackages: ["@repo/logger", "@repo/monitoring", "@repo/analytics"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
    dangerouslyAllowLocalIP: true,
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
