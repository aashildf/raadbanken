import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Nordisk råd ble til Norske klestradisjoner. Gamle lenker sendes videre.
  async redirects() {
    return [
      {
        source: "/artikkel/nordisk-rad",
        destination: "/artikkel/norske-klestradisjoner",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
