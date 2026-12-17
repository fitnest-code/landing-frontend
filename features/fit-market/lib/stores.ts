import { MEMBERSHIPS } from "@/features/fitness-centers/lib/membership";
import type { LandingStore } from "@/lib/api/landing";

/** Package ids 1-4 are Bronze to Platinum, as on the pricing page. */
export const planDiscounts = (store: LandingStore) =>
  store.packageDiscounts.flatMap(({ packageId, percent }) => {
    const tier = MEMBERSHIPS[packageId - 1];
    return tier ? [{ tier, percent }] : [];
  });
