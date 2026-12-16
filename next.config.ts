import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  // Files in public/ have no hash in their name, so cache them for a day and refresh in the background.
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
      ],
    },
    {
      // Not for /api: pictures there have their own, stricter policy, and this one would replace it.
      source: "/((?!api/).*)",
      headers: [
        {
          // Other sites cannot show this one in a frame. Yandex Metrika can: its click maps need it.
          key: "Content-Security-Policy",
          value:
            "base-uri 'self'; form-action 'self'; object-src 'none'; frame-ancestors 'self' https://*.webvisor.com https://metrika.yandex.ru https://metrika.yandex.com https://metrica.yandex.com",
        },
      ],
    },
    {
      source: "/:dir(images|icons|videos)/:path*",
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
  },
};

export default nextConfig;
