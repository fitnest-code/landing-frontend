import { MEMBERSHIPS } from "@/features/fitness-centers/lib/membership";
import type { GymsFiltersValue } from "@/features/fitness-centers/sections/FiltersSection";
import type { LandingStore, MembershipTier } from "@/lib/api/landing";

/** Package ids 1-4 are Bronze to Platinum, as on the pricing page. */
export const planDiscounts = (store: LandingStore) =>
  store.packageDiscounts.flatMap(({ packageId, percent }) => {
    const tier = MEMBERSHIPS[packageId - 1];
    return tier ? [{ tier, percent }] : [];
  });

/** "İdman", "idman" and "ıdman" are the same word to someone searching. */
const fold = (text: string) =>
  text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i").replace(/ə/g, "e");

export const filterStores = (
  stores: LandingStore[],
  { query, city, rayon, category }: GymsFiltersValue,
  membership: MembershipTier | "",
) => {
  const words = fold(query.trim());
  return stores.filter(
    (store) =>
      (!city || store.city === city) &&
      (!rayon || store.rayon === rayon) &&
      (!category || store.category === category) &&
      (!membership || planDiscounts(store).some(({ tier }) => tier === membership)) &&
      fold([store.name, store.city, store.rayon, store.addressText].join(" ")).includes(words),
  );
};
