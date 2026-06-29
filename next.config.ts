import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async rewrites() {
    const wpUrl = process.env.WORDPRESS_API_URL || "";
    if (!wpUrl) return [];
    return [
      {
        source: "/wp-content/:path*",
        destination: `${wpUrl}/wp-content/:path*`,
      },
    ];
  },
};

export default nextConfig;
