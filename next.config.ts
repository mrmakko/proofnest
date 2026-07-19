import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  output: "standalone",
  experimental: {
    serverActions: {
      // Evidence uploads go through a server action; cap matches MAX_TOTAL_BYTES.
      bodySizeLimit: "100mb",
    },
  },
};

export default nextConfig;
