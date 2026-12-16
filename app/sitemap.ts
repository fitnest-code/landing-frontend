import type { MetadataRoute } from "next";
import { getLandingGymsPageServer } from "@/lib/api/landing";
import { newsArticles } from "@/features/news/data";
import { locales } from "@/lib/i18n/config";
import { createAbsoluteUrl } from "@/lib/seo";

const staticRoutes = [
  "/",
  "/offers",
  "/hemreylik",
  "/payment-options",
  "/payment-options/birbank",
  "/payment-options/abb",
  "/payment-options/coin",
  "/payment-options/bob",
  "/bmi",
  "/fit-market",
  "/fitness-centers",
  "/faq",
  "/news",
  "/contact",
  "/elaqe",
  "/partner",
  "/about",
  "/corporate",
  "/feedback",
  "/privacy",
  "/terms",
];

const toLocalizedPath = (path: string, locale: (typeof locales)[number]) =>
  path === "/" ? `/${locale}` : `/${locale}${path}`;

const routePriority = (path: string) => {
  if (path === "/") return 1;
  if (path === "/fitness-centers" || path === "/offers") return 0.9;
  if (path.startsWith("/fitness-centers/")) return 0.8;
  return 0.7;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const routeSet = new Set<string>(staticRoutes);
  for (const article of newsArticles) {
    routeSet.add(`/news/${article.slug}`);
  }

  try {
    const pageSize = 50;
    const first = await getLandingGymsPageServer("az", 1, pageSize);
    const gyms = [...first.items];
    const totalPages = Math.max(1, Math.ceil((first.total || gyms.length) / pageSize));
    for (let page = 2; page <= totalPages && page <= 40; page += 1) {
      const next = await getLandingGymsPageServer("az", page, pageSize);
      gyms.push(...next.items);
    }
    const seen = new Set<string>();
    for (const gym of gyms) {
      if (seen.has(gym.gymId)) continue;
      seen.add(gym.gymId);
      routeSet.add(`/fitness-centers/${gym.gymId}`);
    }
  } catch {
    // Ignore upstream errors and return static sitemap routes.
  }

  const entries: MetadataRoute.Sitemap = [];
  for (const path of routeSet) {
    for (const locale of locales) {
      entries.push({
        url: createAbsoluteUrl(toLocalizedPath(path, locale)),
        lastModified,
        changeFrequency: path === "/" ? "weekly" : "daily",
        priority: routePriority(path),
      });
    }
  }

  return entries;
}
