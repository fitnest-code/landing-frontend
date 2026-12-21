/** What the browser itself asks for, through this website's own address. */
import {
  imageSrc,
  mapItems,
  toGym,
  toSearch,
  toStore,
  type LandingFilters,
  type LandingGoal,
  type LandingGym,
  type LandingPage,
  type LandingPageRequest,
  type LandingPlace,
  type LandingQuery,
  type LandingStore,
  type PlaceKind,
} from "./landing";

async function get<T>(path: string, params: Record<string, string | number | undefined> = {}): Promise<T> {
  const response = await fetch(`/api/proxy/${path}?${toSearch(params)}`, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  return response.json();
}

export const fetchGyms = async (lang: string, request: LandingPageRequest) =>
  mapItems(await get<LandingPage<LandingGym>>("gyms", { ...request, lang }), toGym);

export const fetchStores = async (request: LandingPageRequest) =>
  mapItems(await get<LandingPage<LandingStore>>("stores", request), toStore);

export const fetchGym = async (lang: string, gymId: string) => toGym(await get<LandingGym>(`gyms/${gymId}`, { lang }));

export const fetchStore = async (storeId: string) => toStore(await get<LandingStore>(`stores/${storeId}`));

/** Every match at once, not only those on the page. */
export const fetchPlaces = async (kind: PlaceKind, lang: string, query: LandingQuery) =>
  (await get<{ items: LandingPlace[] }>(`${kind}/places`, { ...query, lang })).items.map((place) => ({
    ...place,
    coverImageUrl: imageSrc(place.coverImageUrl),
  }));

export const fetchGymFilters = (lang: string) => get<LandingFilters>("gyms/filters", { lang });

export const fetchGoals = async (lang: string) =>
  (await get<{ items: LandingGoal[] }>("goals", { lang })).items.map((goal) => ({
    ...goal,
    imageUrl: imageSrc(goal.imageUrl),
  }));

type Forms = {
  "contact-messages": { name: string; email: string; topic: string; message: string };
  "partner-applications": { gymName: string; contactName: string; phone: string; email?: string; activity: string };
  "bmi-requests": {
    phone: string;
    email?: string;
    goalCode: string;
    goalTitle: string;
    heightCm: number;
    weightKg: number;
    age?: number;
    gender?: string;
    consent: true;
  };
};

/** "limited": too many were sent from this address, so it helps to wait. */
export type SendResult = "success" | "limited" | "error";

export async function sendForm<K extends keyof Forms>(form: K, values: Forms[K]): Promise<SendResult> {
  // An optional field left empty is not sent.
  const body = Object.fromEntries(
    Object.entries(values)
      .map(([name, value]) => [name, typeof value === "string" ? value.trim() : value])
      .filter(([, value]) => value !== ""),
  );
  try {
    const response = await fetch(`/api/proxy/${form}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    });
    if (response.ok) return "success";
    return response.status === 429 ? "limited" : "error";
  } catch {
    return "error";
  }
}
