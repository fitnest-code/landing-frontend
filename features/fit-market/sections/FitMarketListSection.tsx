"use client";

import PlaceListSection, { type PlaceListData } from "@/features/fitness-centers/sections/PlaceListSection";
import StorePosterCard from "@/features/home/components/StorePosterCard";
import type { LandingPackage, LandingStore } from "@/lib/api/landing";
import { fetchStore, fetchStores } from "@/lib/api/landing-client";
import { toTelHref } from "@/lib/constants/app-links";
import { useI18n } from "@/lib/i18n/provider";
import FitMarketCard from "../components/FitMarketCard";
import { planDiscounts } from "../lib/stores";

const FitMarketListSection = ({ packages, ...data }: PlaceListData<LandingStore> & { packages: LandingPackage[] }) => {
  const { t } = useI18n();

  return (
    <PlaceListSection
      {...data}
      kind="stores"
      emptyText={t.fitMarket.listEmpty}
      getKey={(store) => store.storeId}
      fetchPage={fetchStores}
      fetchOne={fetchStore}
      renderCard={(store, view, { membership }) =>
        view === "grid" ? (
          <StorePosterCard
            name={store.name}
            subtitle={[store.rayon, store.city].filter(Boolean).join(", ") || store.addressText || ""}
            discounts={planDiscounts(store, packages)}
            image={store.coverImageUrl}
            href={store.socialUrl ?? (store.phone ? toTelHref(store.phone) : undefined)}
            external={Boolean(store.socialUrl)}
            // Two in a row on phones: the discounts take two lines there.
            className="max-sm:aspect-[2/3]"
          />
        ) : (
          <FitMarketCard store={store} packages={packages} membership={membership} big={view === "big"} />
        )
      }
      renderMapCard={(store, { membership }) => <FitMarketCard store={store} packages={packages} membership={membership} onMap />}
    />
  );
};

export default FitMarketListSection;
