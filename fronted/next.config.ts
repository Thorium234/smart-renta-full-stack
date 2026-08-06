import type { NextConfig } from "next";

// Backend base URL used by the /api/v1 rewrite proxy.
// Compose passes this as a build arg so the standalone build bakes it in.
// Falls back to the production API so existing deploys are unchanged.
const backendUrl =
  process.env.BACKEND_URL || "https://smart-rentals-production.up.railway.app";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${backendUrl}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
