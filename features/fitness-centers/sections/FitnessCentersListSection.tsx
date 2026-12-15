"use client";

import { useEffect, useId, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname, useSearchParams } from "next/navigation";
import { MEMBERSHIP_LABELS, TIER_SURFACE } from "@/features/home/components/MembershipBadge";
import type { LandingGymFilters } from "@/lib/api/landing";
import { getAllLandingGymsV2, type LandingGymV2 } from "@/lib/api/landing-v2";
import { BAKI_RAYONS, isBakiCity } from "@/lib/constants/az-cities";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import FitnessCenterCard from "../components/FitnessCenterCard";
import GymListSkeleton from "../components/GymListSkeleton";
import LazyGymMap from "../components/LazyGymMap";
import { MEMBERSHIPS, toMembership } from "../lib/membership";
import FiltersSection, { type GymsFiltersValue } from "./FiltersSection";

type FitnessCentersListSectionProps = {
  gyms: LandingGymV2[];
  filters: LandingGymFilters;
};

const FitnessCentersListSection = ({ gyms: initialGyms, filters: options }: FitnessCentersListSectionProps) => {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const highlightId = useId();
  const reduceMotion = useReducedMotion();
  const membership = toMembership(useSearchParams().get("membership"));
  const [filters, setFilters] = useState<GymsFiltersValue>({ query: "", city: "", rayon: "", category: "" });
  const [query, setQuery] = useState("");
  const { city, rayon, category } = filters;
  const queryKey = ["landing-gyms", locale, query, city, rayon, category, membership];
  // The server already sent the gyms for the first set of filters.
  const [firstKey] = useState(() => queryKey.join());
  const { data: gyms = [], isFetching: loading } = useQuery({
    queryKey,
    queryFn: () => getAllLandingGymsV2(locale, { q: query, city, rayon, category, membership }),
    initialData: queryKey.join() === firstKey ? initialGyms : undefined,
    placeholderData: keepPreviousData,
    staleTime: 5 * 60_000,
  });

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

      <LazyGymMap gyms={gyms} />

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p aria-live="polite" className="text-base text-title">
          {t.centers.found.replace("{n}", String(gyms.length))}
        </p>
        <div
          role="group"
          aria-label={t.centers.membership}
          className="flex rounded-full bg-black/[0.04] p-1.5 dark:bg-white/5"
        >
          {(["", ...MEMBERSHIPS] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              aria-pressed={tier === membership}
              // Only the address changes; the page itself is not requested again.
              onClick={() =>
                window.history.replaceState(null, "", tier ? `${pathname}?membership=${tier}` : pathname)
              }
              className={cn(
                "relative h-11 flex-1 cursor-pointer rounded-full px-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-cyan max-[359px]:px-1 max-[359px]:text-xs sm:px-5 sm:text-base",
                tier !== membership
                  ? "text-heading hover:text-desc-2 dark:hover:text-cyan"
                  : tier === "platinum"
                    ? "text-white"
                    : "text-brand",
              )}
            >
              {tier === membership && (
                // One shared element, as in the pricing switch: it slides to the new plan.
                <motion.span
                  aria-hidden
                  layoutId={highlightId}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                  className={cn("absolute inset-0 rounded-full shadow-md", tier ? TIER_SURFACE[tier] : "bg-cyan")}
                />
              )}
              <span className="relative">{tier ? MEMBERSHIP_LABELS[tier] : t.centers.allOption}</span>
            </button>
          ))}
        </div>
      </div>

      {loading && gyms.length === 0 ? (
        <GymListSkeleton />
      ) : gyms.length === 0 ? (
        <p className="py-16 text-center text-base text-title">{t.centers.listEmpty}</p>
      ) : (
        <ul className={cn("grid gap-5 transition-opacity lg:grid-cols-2", loading && "opacity-50")}>
          {gyms.map((gym) => (
            <li key={gym.gymId} className="min-w-0">
              <FitnessCenterCard gym={gym} href={addLocaleToPathname(`/fitness-centers/${gym.gymId}`, locale)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FitnessCentersListSection;
