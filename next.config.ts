import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  // Files in public/ have no hash in their name, so cache them for a day and refresh in the background.
  headers: async () => [
    {
      source: "/:dir(images|icons)/:path*",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=86400, stale-while-revalidate=604800",
        },
      ],
    },
  ],
  images: {
    // Avoid 3840px `/_next/image` variants — they 502 on the large payment/hero assets.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // Keep resized images for a day instead of re-encoding them every 4 hours.
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
