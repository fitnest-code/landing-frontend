/** Public data of the website, as `/landing/v1` sends it. Server-side reading is in landing-server.ts. */

export type MembershipTier = "bronze" | "silver" | "gold" | "platinum";

export type LandingStats = {
  gymCount: number;
  trainerCount: number;
  platinumGymCount: number;
  packageCount: number;
  monthlyVisitLimit: number;
};

export type LandingGym = {
  gymId: string;
  name: string;
  /** Usually the gym's logo. */
  coverImageUrl: string;
  /** The first real photo. */
  photoUrl: string | null;
  location: string | null;
  city: string | null;
  rayon: string | null;
  latitude: number | null;
  longitude: number | null;
  categories: { name: string; iconUrl: string | null }[];
  /** Lowest package that unlocks entry. */
  minEntryMembership: MembershipTier;
};

export type LandingGymDetail = LandingGym & {
  galleryImageUrls: string[];
  workHours: string[];
  accessMemberships: MembershipTier[];
  description: string | null;
  amenities: string[];
  note: string | null;
};

export type LandingGymFilters = {
  cities: string[];
  rayonsByCity: Record<string, string[]>;
  categories: string[];
};

export type LandingGymQuery = {
  q?: string;
  city?: string;
  rayon?: string;
  category?: string;
  membership?: string;
};

export type LandingLogo = { gymId: string; name: string; logoUrl: string };

export type LandingStore = {
  storeId: number;
  name: string;
  coverImageUrl: string;
  city: string | null;
  rayon: string | null;
  addressText: string | null;
  latitude: number | null;
  longitude: number | null;
  category: string | null;
  discounts: string[];
  /** Which package gives which discount. */
  packageDiscounts: { packageId: number; percent: number }[];
  isNew: boolean;
  phone: string | null;
  workHoursText: string | null;
  socialUrl: string | null;
};

export type LandingPackage = {
  packageId: number;
  name: string;
  benefits: string[];
  options: {
    optionId: number;
    durationMonths: number;
    visitLimit: number;
    /** Before the discount. */
    basePrice: number;
    /** What the visitor pays. */
    price: number;
    currency: string;
  }[];
};

export type LandingGoal = { code: string; title: string; subtitle: string | null; imageUrl: string | null };

export type LandingContact = { email: string | null; phone: string | null };

export type LandingFaqCategory = { id: number; name: string };
export type LandingFaq = { id: number; question: string; answer: string; category: LandingFaqCategory | null };
export type LandingFaqs = { items: LandingFaq[]; categories: LandingFaqCategory[] };

export type LandingLegalDocument = { version: string | null; content: string | null; updatedAt: string | null };

export type LandingPage<T> = { items: T[]; total: number; page: number; pageSize: number };

/** One call returns every gym or store. */
export const ALL = 500;
export const FALLBACK_GYM_IMAGE = "/images/main-page.webp";

/** Pictures go through this website, which caches them. The services leave out what a gym or goal does not have. */
export const imageSrc = (url: string | null | undefined) =>
  url
    ?.replace(/^\/landing\/v1\/goals\/images\//, "/api/goals-image/")
    .replace(/^\/landing\/v1\/media\//, "/api/media/") ?? null;

export const toGym = <T extends LandingGym>(gym: T): T => ({
  ...gym,
  coverImageUrl: imageSrc(gym.coverImageUrl) ?? FALLBACK_GYM_IMAGE,
  photoUrl: imageSrc(gym.photoUrl),
});

export const gymCategory = (gym: LandingGym) => gym.categories.map(({ name }) => name).join(" & ");

/** `?lang=az&city=...` without the empty values. */
export const toSearch = (params: Record<string, string | number | undefined>) =>
  new URLSearchParams(
    Object.entries(params).flatMap(([name, value]) => (value ? [[name, String(value).trim()]] : [])),
  ).toString();
