"use client";

import { useMemo, useState } from "react";
import LazyGymMap from "@/features/fitness-centers/components/LazyGymMap";
import MembershipTabs from "@/features/fitness-centers/components/MembershipTabs";
import FiltersSection, { type GymsFiltersValue } from "@/features/fitness-centers/sections/FiltersSection";
import type { LandingStore, MembershipTier } from "@/lib/api/landing";
import { useI18n } from "@/lib/i18n/provider";
import FitMarketCard from "../components/FitMarketCard";
import { filterStores, planDiscounts } from "../lib/stores";

const namesOf = (values: (string | null)[]) =>
  [...new Set(values)].filter((value): value is string => Boolean(value)).sort((a, b) => a.localeCompare(b, "az"));

/** All stores are already on the page, so filters and tabs work without asking the server again. */
const FitMarketListSection = ({ stores }: { stores: LandingStore[] }) => {
  const { t } = useI18n();
  const [filters, setFilters] = useState<GymsFiltersValue>({ query: "", city: "", rayon: "", category: "" });
  const [membership, setMembership] = useState<MembershipTier | "">("");
  const shown = useMemo(() => filterStores(stores, filters, membership), [stores, filters, membership]);
  const places = useMemo(() => shown.map((store) => ({ ...store, id: String(store.storeId) })), [shown]);

  return (
    <div className="flex flex-col gap-6">
      <FiltersSection
        value={filters}
        cities={namesOf(stores.map((store) => store.city))}
        rayons={filters.city ? namesOf(stores.filter((store) => store.city === filters.city).map((store) => store.rayon)) : []}
        categories={namesOf(stores.map((store) => store.category))}
        onChange={setFilters}
      />

      {stores.some((store) => store.latitude && store.longitude) && (
        <LazyGymMap
          places={places}
          renderCard={(id) => {
            const store = shown.find((item) => String(item.storeId) === id);
            return store && <FitMarketCard store={store} membership={membership} className="dark:bg-surface" />;
          }}
        />
      )}

      <div className="flex flex-col gap-4 md:min-h-14 md:flex-row md:items-center md:justify-between">
        <p aria-live="polite" className="text-base text-title">
          {t.centers.found.replace("{n}", String(shown.length))}
        </p>
        {stores.some((store) => planDiscounts(store).length > 0) && (
          <MembershipTabs value={membership} onChange={setMembership} />
        )}
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-center text-base text-title">{t.fitMarket.listEmpty}</p>
      ) : (
        <ul className="grid gap-5 lg:grid-cols-2">
          {shown.map((store) => (
            <li key={store.storeId} className="min-w-0">
              <FitMarketCard store={store} membership={membership} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FitMarketListSection;
