import { tiersById } from "@/features/offers/lib/tiers";
import type { LandingPackage, LandingStore } from "@/lib/api/landing";

/** A store's discount per plan; the plans are told apart by the packages' names, not their ids. */
export const planDiscounts = (store: LandingStore, packages: LandingPackage[]) => {
  const tiers = tiersById(packages);
  return store.packageDiscounts.flatMap(({ packageId, percent }) => {
    const tier = tiers.get(packageId);
    return tier ? [{ tier, percent }] : [];
  });
};
