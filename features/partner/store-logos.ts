import type { LandingStore } from "@/lib/api/landing";

export const storeLogos = (stores: LandingStore[]) =>
  stores.map((store) => ({ name: store.name, logoUrl: store.coverImageUrl }));
