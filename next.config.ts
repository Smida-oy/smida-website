import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 82],
  },
  async redirects() {
    return [
      { source: "/tietosuojaseloste", destination: "/privacypolicy", permanent: true },
    ];
  },
};

export default nextConfig;
