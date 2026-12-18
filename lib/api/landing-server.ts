import "server-only";
import { unstable_rethrow } from "next/navigation";
import { cache } from "react";
import {
  ALL,
  FALLBACK_GYM_IMAGE,
  imageSrc,
  mapItems,
  toGym,
  toGymDetail,
  toSearch,
  toStore,
  type LandingContact,
  type LandingFaqs,
  type LandingFilters,
  type LandingGoal,
  type LandingGym,
  type LandingGymDetail,
  type LandingLegalDocument,
  type LandingLogo,
  type LandingPackage,
  type LandingPage,
  type LandingPageRequest,
  type LandingStats,
  type LandingStore,
  type PlaceKind,
} from "./landing";
import { LANDING_API } from "./landing-origin";

/** The service answers from memory and knows about every change, so nothing is kept here: edits show at once. */
async function read<T>(path: string, params: Record<string, string | number | undefined> = {}): Promise<T | null> {
  const response = await fetch(`${LANDING_API}/${path}?${toSearch(params)}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`landing/${path} answered ${response.status}`);
  return response.json();
}

/** A part of the page that fails is shown empty, so the rest of the page still opens. */
async function readOr<T>(fallback: T, ...request: Parameters<typeof read>): Promise<T> {
  try {
    return (await read<T>(...request)) ?? fallback;
  } catch (error) {
    // Next stops a build-time render with an error of its own; that one is not a failure.
    unstable_rethrow(error);
    console.error(`landing/${request[0]} failed`, error);
    return fallback;
  }
}

const empty = { items: [] };

// React's cache: several parts of one page ask for the same data, the service is asked once.
export const getLandingStats = cache(() => readOr<LandingStats | null>(null, "stats"));

/** Null when it could not be read: the browser then asks again itself. */
export async function getGymPage(lang: string, request: LandingPageRequest) {
  const page = await readOr<LandingPage<LandingGym> | null>(null, "gyms", { ...request, lang });
  return page && mapItems(page, toGym);
}

export async function getStorePage(request: LandingPageRequest) {
  const page = await readOr<LandingPage<LandingStore> | null>(null, "stores", request);
  return page && mapItems(page, toStore);
}

export const getLandingFilters = (kind: PlaceKind, lang: string) =>
  readOr<LandingFilters>({ cities: [], rayonsByCity: {}, categories: [] }, `${kind}/filters`, { lang });

/**
 * The newest first, up to `limit`; without one, all of them. The service caps a page at ALL and answers an
 * out-of-range page with the last one, so the page count comes from the first page's total.
 */
async function readNewest<T>(path: string, params: Record<string, string>, limit?: number): Promise<T[]> {
  const pageSize = Math.min(limit ?? ALL, ALL);
  const first = await readOr<LandingPage<T> | null>(null, path, { ...params, page: 1, pageSize });
  if (!first) return [];
  const wanted = Math.min(limit ?? first.total, first.total);
  const pages = Math.ceil(wanted / pageSize);
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, pages - 1) }, (_, i) =>
      readOr<LandingPage<T> | null>(null, path, { ...params, page: i + 2, pageSize }),
    ),
  );
  return [first, ...rest].flatMap((page) => page?.items ?? []).slice(0, wanted);
}

export const getLandingGyms = cache(async (lang: string, limit?: number) =>
  (await readNewest<LandingGym>("gyms", { lang }, limit)).map(toGym),
);

export const getLandingStores = cache(async (limit?: number) =>
  (await readNewest<LandingStore>("stores", {}, limit)).map(toStore),
);

/** Null when there is no such gym. Any other failure throws: the gym exists, so the page must not say "not found". */
export const getLandingGym = cache(async (lang: string, gymId: string): Promise<LandingGymDetail | null> => {
  if (!/^[1-9][0-9]{0,17}$/.test(gymId)) return null;
  const gym = await read<LandingGymDetail>(`gyms/${gymId}`, { lang });
  return gym && toGymDetail(gym);
});

export async function getLandingLogos(): Promise<LandingLogo[]> {
  const { items } = await readOr<{ items: LandingLogo[] }>(empty, "gyms/logos", { limit: 48 });
  return items.map((logo) => ({ ...logo, logoUrl: imageSrc(logo.logoUrl) ?? FALLBACK_GYM_IMAGE }));
}

export const getLandingPackages = async (lang: string) =>
  (await readOr<{ items: LandingPackage[] }>(empty, "packages", { lang })).items;

export async function getLandingGoals(lang: string): Promise<LandingGoal[]> {
  const { items } = await readOr<{ items: LandingGoal[] }>(empty, "goals", { lang });
  return items.map((goal) => ({ ...goal, imageUrl: imageSrc(goal.imageUrl) }));
}

export const getLandingContact = cache(() => readOr<LandingContact>({ email: null, phone: null }, "contact"));

export async function getLandingFaqs(lang: string): Promise<LandingFaqs> {
  const { items, categories } = await readOr<LandingFaqs>({ items: [], categories: [] }, "faqs", { lang });
  return { items, categories: categories.map((category) => ({ ...category, imageUrl: imageSrc(category.imageUrl) })) };
}

export const getLandingLegal = (lang: string, kind: "privacy-policy" | "terms-of-use") =>
  readOr<LandingLegalDocument | null>(null, `legal/${kind}`, { lang });
