import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Vert coaching programs are no longer sold here: their pages
  // (/vert, /vert/checkout, /vert/payment-success) send people to the home
  // page. Temporary redirects, so they can come back by removing this.
  async redirects() {
    return [
      { source: "/vert", destination: "/", permanent: false },
      { source: "/vert/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
