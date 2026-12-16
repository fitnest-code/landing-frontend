/** What the browser itself asks for, through this website's own address. */
import {
  ALL,
  imageSrc,
  toGym,
  toSearch,
  type LandingGoal,
  type LandingGym,
  type LandingGymFilters,
  type LandingGymQuery,
  type LandingPage,
} from "./landing";

async function get<T>(path: string, params: Record<string, string | number | undefined>): Promise<T> {
  const response = await fetch(`/api/proxy/${path}?${toSearch(params)}`, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  return response.json();
}

export const fetchGyms = async (lang: string, query: LandingGymQuery) =>
  (await get<LandingPage<LandingGym>>("gyms", { ...query, lang, pageSize: ALL })).items.map(toGym);

export const fetchGymFilters = (lang: string) => get<LandingGymFilters>("gyms/filters", { lang });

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

/** True when the form was received. */
export async function sendForm<K extends keyof Forms>(form: K, values: Forms[K]): Promise<boolean> {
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
    return response.ok;
  } catch {
    return false;
  }
}
