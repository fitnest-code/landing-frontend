"use client";

import type { LandingGym } from "@/lib/api/landing";
import { fetchGym, fetchGyms } from "@/lib/api/landing-client";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";
import FitnessCenterBigCard from "../components/FitnessCenterBigCard";
import FitnessCenterCard from "../components/FitnessCenterCard";
import GymPosterCard from "../components/GymPosterCard";
import PlaceListSection, { type PlaceListData } from "./PlaceListSection";

const CARD = { big: FitnessCenterBigCard, list: FitnessCenterCard, grid: GymPosterCard };

const FitnessCentersListSection = (data: PlaceListData<LandingGym>) => {
  const { t, locale } = useI18n();
  const hrefOf = (gym: LandingGym) => addLocaleToPathname(`/fitness-centers/${gym.gymId}`, locale);

  return (
    <PlaceListSection
      {...data}
      kind="gyms"
      emptyText={t.centers.listEmpty}
      getKey={(gym) => gym.gymId}
      fetchPage={(request) => fetchGyms(locale, request)}
      fetchOne={(id) => fetchGym(locale, id)}
      renderCard={(gym, view) => {
        const Card = CARD[view];
        return <Card gym={gym} href={hrefOf(gym)} />;
      }}
      renderMapCard={(gym) => (
        <FitnessCenterCard gym={gym} href={hrefOf(gym)} className="motion-safe:hover:translate-y-0 dark:bg-surface" />
      )}
    />
  );
};

export default FitnessCentersListSection;
