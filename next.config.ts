import type { NextConfig } from "next";

const KONFERDA_API_URL = (
  process.env.NEXT_PUBLIC_KONFERDA_API_URL ||
  "https://konferda-iai-jateng-2027.vercel.app"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/konferda/:path*",
        destination: `${KONFERDA_API_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
