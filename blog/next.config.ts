import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.flhouse.gov" },
      { protocol: "https", hostname: "flhouse.gov" },
      { protocol: "https", hostname: "www.flsenate.gov" },
      { protocol: "https", hostname: "flsenate.gov" },
    ],
  },
};

export default nextConfig;