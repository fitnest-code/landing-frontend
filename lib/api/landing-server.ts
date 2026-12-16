import "server-only";
import { unstable_rethrow } from "next/navigation";
import { cache } from "react";
import {
  ALL,
  FALLBACK_GYM_IMAGE,
  imageSrc,
  toGym,
  toSearch,
  type LandingContact,
  type LandingFaqs,
  type LandingGoal,
  type LandingGym,
  type LandingGymDetail,
  type LandingGymFilters,
  type LandingGymQuery,
  type LandingLegalDocument,
  type LandingLogo,
  type LandingPackage,
  type LandingPage,
  type LandingStats,
  type LandingStore,
} from "./landing";
import { LANDING_API } from "./landing-origin";

const FALLBACK_STORE_IMAGE = "/images/first.png";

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

export const getLandingGyms = cache(async (lang: string) => getFilteredGyms(lang, {}));

export async function getFilteredGyms(lang: string, query: LandingGymQuery): Promise<LandingGym[]> {
  const { items } = await readOr<Pick<LandingPage<LandingGym>, "items">>(empty, "gyms", { ...query, lang, pageSize: ALL });
  return items.map(toGym);
}

export async function getNewestGyms(lang: string, pageSize: number): Promise<LandingGym[]> {
  const { items } = await readOr<Pick<LandingPage<LandingGym>, "items">>(empty, "gyms", { lang, pageSize });
  return items.map(toGym);
}

export const getLandingGymFilters = (lang: string) =>
  readOr<LandingGymFilters>({ cities: [], rayonsByCity: {}, categories: [] }, "gyms/filters", { lang });

/** Null when there is no such gym. Any other failure throws: the gym exists, so the page must not say "not found". */
export const getLandingGym = cache(async (lang: string, gymId: string): Promise<LandingGymDetail | null> => {
  if (!/^[1-9][0-9]{0,17}$/.test(gymId)) return null;
  const gym = await read<LandingGymDetail>(`gyms/${gymId}`, { lang });
  return gym && { ...toGym(gym), galleryImageUrls: gym.galleryImageUrls.flatMap((url) => imageSrc(url) ?? []) };
});

export async function getLandingLogos(): Promise<LandingLogo[]> {
  const { items } = await readOr<{ items: LandingLogo[] }>(empty, "gyms/logos", { limit: 48 });
  return items.map((logo) => ({ ...logo, logoUrl: imageSrc(logo.logoUrl) ?? FALLBACK_GYM_IMAGE }));
}

export async function getLandingStores(pageSize = ALL): Promise<LandingStore[]> {
  const { items } = await readOr<Pick<LandingPage<LandingStore>, "items">>(empty, "stores", { pageSize });
  return items.map((store) => ({ ...store, coverImageUrl: imageSrc(store.coverImageUrl) ?? FALLBACK_STORE_IMAGE }));
}

export const getLandingPackages = async (lang: string) =>
  (await readOr<{ items: LandingPackage[] }>(empty, "packages", { lang })).items;

export async function getLandingGoals(lang: string): Promise<LandingGoal[]> {
  const { items } = await readOr<{ items: LandingGoal[] }>(empty, "goals", { lang });
  return items.map((goal) => ({ ...goal, imageUrl: imageSrc(goal.imageUrl) }));
}

export const getLandingContact = cache(() => readOr<LandingContact>({ email: null, phone: null }, "contact"));

export const getLandingFaqs = (lang: string) => readOr<LandingFaqs>({ items: [], categories: [] }, "faqs", { lang });

export const getLandingLegal = (lang: string, kind: "privacy-policy" | "terms-of-use") =>
  readOr<LandingLegalDocument | null>(null, `legal/${kind}`, { lang });
