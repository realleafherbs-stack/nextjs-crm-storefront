import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      { source: "/:file(hero-home\\.jpg|service-barbershop\\.jpg|assets-htc-global\\.jpg)", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.ducks.co.il" },
      { protocol: "https", hostname: "app.payper.co.il" },
    ],
  },
};

export default nextConfig;
