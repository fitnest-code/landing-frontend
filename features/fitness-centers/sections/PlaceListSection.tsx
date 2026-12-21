"use client";

import type { Key, ReactNode } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import AnimatedCardList from "@/components/common/AnimatedCardList";
import Pagination from "@/components/common/Pagination";
import type { LandingFilters, LandingPage, LandingPageRequest, PlaceKind } from "@/lib/api/landing";
import { fetchPlaces } from "@/lib/api/landing-client";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import GymListSkeleton from "../components/GymListSkeleton";
import LazyGymMap, { GymMapSkeleton } from "../components/LazyGymMap";
import MapCard from "../components/MapCard";
import MembershipTabs from "../components/MembershipTabs";
import ViewSwitch from "../components/ViewSwitch";
import { PAGE_SIZE, toPageRequest, type ListSearch, type ListView } from "../lib/list-search";
import { useListSearch } from "../lib/use-list-search";
import FiltersSection from "./FiltersSection";

const VIEW_CLASS: Record<ListView, string> = {
  big: "lg:grid-cols-1",
  list: "",
  grid: "grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4",
};

/** What a page of one kind gets from the server. `first` is null when the server could not read it. */
export type PlaceListData<T> = { filters: LandingFilters; first: LandingPage<T> | null; firstSearch: ListSearch };

type PlaceListSectionProps<T> = PlaceListData<T> & {
  kind: PlaceKind;
  emptyText: string;
  getKey: (item: T) => Key;
  fetchPage: (request: LandingPageRequest) => Promise<LandingPage<T>>;
  fetchOne: (id: string) => Promise<T>;
  renderCard: (item: T, view: ListView, search: ListSearch) => ReactNode;
  renderMapCard: (item: T, search: ListSearch) => ReactNode;
};

/** Filters, map and one page of gyms or stores. The server sends only that page; the map has its own small list of pins. */
const PlaceListSection = <T,>({
  kind,
  filters,
  first,
  firstSearch,
  emptyText,
  getKey,
  fetchPage,
  fetchOne,
  renderCard,
  renderMapCard,
}: PlaceListSectionProps<T>) => {
  const { t, locale } = useI18n();
  const { search, topRef, text, setText, setFilters, pageHref, setPage, setView } = useListSearch();
  const { view, page: wantedPage, ...query } = search;

  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: ["landing-list", kind, locale, query, view, wantedPage],
    queryFn: () => fetchPage(toPageRequest(search)),
    initialData: first && JSON.stringify(search) === JSON.stringify(firstSearch) ? first : undefined,
    placeholderData: keepPreviousData,
  });
  const { data: places, isError: noMap } = useQuery({
    queryKey: ["landing-places", kind, locale, query],
    queryFn: () => fetchPlaces(kind, locale, query),
    placeholderData: keepPreviousData,
  });

  const pageCount = Math.max(1, Math.ceil((data?.total ?? 0) / PAGE_SIZE[view]));
  const page = Math.min(wantedPage, pageCount);
  // The address can name anything, "constructor" too.
  const rayons = Object.hasOwn(filters.rayonsByCity, query.city) ? filters.rayonsByCity[query.city] : [];

  return (
    <div className="flex flex-col gap-6">
      <FiltersSection
        value={query}
        text={text}
        cities={filters.cities}
        rayons={rayons}
        categories={filters.categories}
        onText={setText}
        onChange={setFilters}
      />

      {places ? (
        <LazyGymMap
          places={places}
          startAtPlaces={Object.values(query).some(Boolean)}
          renderCard={(id) =>
            places.some((place) => place.id === id) && (
              <MapCard key={id} queryKey={[kind, locale, id]} load={() => fetchOne(id)}>
                {(item) => renderMapCard(item, search)}
              </MapCard>
            )
          }
        />
      ) : (
        !noMap && <GymMapSkeleton />
      )}

      <div
        ref={topRef}
        className="flex scroll-mt-[calc(var(--fn-navbar-height,5.5rem)+1rem)] flex-wrap items-center justify-between gap-4"
      >
        <h2 aria-live="polite" className="mr-auto text-base text-title">
          {data && t.centers.found.replace("{n}", String(data.total))}
        </h2>
        <MembershipTabs value={query.membership} onChange={(membership) => setFilters({ membership })} />
        <ViewSwitch value={view} onChange={(next) => setView(next, page)} />
      </div>

      {data?.items.length ? (
        // A new view is a new list: cards of another shape would only stretch on the way.
        <div key={view} className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500">
          <AnimatedCardList
            items={data.items}
            getKey={getKey}
            className={cn("transition-opacity duration-300", VIEW_CLASS[view], isFetching && "opacity-50")}
          >
            {(item) => renderCard(item, view, search)}
          </AnimatedCardList>
          <Pagination page={page} count={pageCount} hrefFor={pageHref} onChange={setPage} />
        </div>
      ) : isFetching ? (
        <GymListSkeleton stores={kind === "stores"} />
      ) : (
        <div className="flex flex-col items-center gap-5 py-16 text-center text-base text-title motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500">
          <p>{isError ? t.status.errorTitle : emptyText}</p>
          {isError && (
            <button
              type="button"
              onClick={() => refetch()}
              className="h-12 cursor-pointer rounded-xl bg-cyan px-6 font-medium text-brand transition-colors hover:bg-cyan/80 dark:hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              {t.status.retry}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default PlaceListSection;
