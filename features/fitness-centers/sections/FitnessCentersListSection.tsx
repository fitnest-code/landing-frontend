"use client";

import { useEffect, useMemo, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { usePathname, useSearchParams } from "next/navigation";
import AnimatedCardList from "@/components/common/AnimatedCardList";
import type { LandingGymFilters } from "@/lib/api/landing";
import { getAllLandingGymsV2, type LandingGymV2 } from "@/lib/api/landing-v2";
import { BAKI_RAYONS, isBakiCity } from "@/lib/constants/az-cities";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import FitnessCenterCard from "../components/FitnessCenterCard";
import GymListSkeleton from "../components/GymListSkeleton";
import LazyGymMap from "../components/LazyGymMap";
import MembershipTabs from "../components/MembershipTabs";
import { toMembership } from "../lib/membership";
import FiltersSection, { type GymsFiltersValue } from "./FiltersSection";

const NO_GYMS: LandingGymV2[] = [];

type FitnessCentersListSectionProps = {
  gyms: LandingGymV2[];
  filters: LandingGymFilters;
};

const FitnessCentersListSection = ({ gyms: initialGyms, filters: options }: FitnessCentersListSectionProps) => {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const membership = toMembership(useSearchParams().get("membership"));
  const [filters, setFilters] = useState<GymsFiltersValue>({ query: "", city: "", rayon: "", category: "" });
  const [query, setQuery] = useState("");
  const { city, rayon, category } = filters;
  const queryKey = ["landing-gyms", locale, query, city, rayon, category, membership];
  // The server already sent the gyms for the first set of filters.
  const [firstKey] = useState(() => queryKey.join());
  const { data: gyms = NO_GYMS, isFetching: loading } = useQuery({
    queryKey,
    queryFn: () => getAllLandingGymsV2(locale, { q: query, city, rayon, category, membership }),
    initialData: queryKey.join() === firstKey ? initialGyms : undefined,
    placeholderData: keepPreviousData,
  });

  const places = useMemo(() => gyms.map((gym) => ({ ...gym, id: gym.gymId })), [gyms]);

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(filters.query.trim()), 350);
    return () => window.clearTimeout(timer);
  }, [filters.query]);

  const rayons = isBakiCity(city)
    ? (options.rayonsByCity?.["Bakı"] ?? options.rayonsByCity?.[city] ?? [...BAKI_RAYONS])
    : [];

  return (
    <div className="flex flex-col gap-6">
      <FiltersSection
        value={filters}
        cities={options.cities}
        rayons={rayons}
        categories={options.categories}
        onChange={setFilters}
      />

      <LazyGymMap
        places={places}
        renderCard={(id) => {
          const gym = gyms.find((item) => item.gymId === id);
          return (
            gym && (
              <FitnessCenterCard
                gym={gym}
                href={addLocaleToPathname(`/fitness-centers/${id}`, locale)}
                className="motion-safe:hover:translate-y-0 dark:bg-surface"
              />
            )
          );
        }}
      />

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p aria-live="polite" className="text-base text-title">
          {t.centers.found.replace("{n}", String(gyms.length))}
        </p>
        <MembershipTabs
          value={membership}
          // Only the address changes; the page itself is not requested again.
          onChange={(tier) => window.history.replaceState(null, "", tier ? `${pathname}?membership=${tier}` : pathname)}
        />
      </div>

      {loading && gyms.length === 0 ? (
        <GymListSkeleton />
      ) : gyms.length === 0 ? (
        <p className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500 py-16 text-center text-base text-title">{t.centers.listEmpty}</p>
      ) : (
        <AnimatedCardList
          items={gyms}
          getKey={(gym) => gym.gymId}
          className={cn("transition-opacity duration-300", loading && "opacity-50")}
        >
          {(gym) => <FitnessCenterCard gym={gym} href={addLocaleToPathname(`/fitness-centers/${gym.gymId}`, locale)} />}
        </AnimatedCardList>
      )}
    </div>
  );
};

export default FitnessCentersListSection;
