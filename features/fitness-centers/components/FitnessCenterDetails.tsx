import {
  ArrowUpRightIcon,
  CaretLeftIcon,
  CheckCircleIcon,
  InfoIcon,
  MapPinIcon,
  NoteIcon,
} from "@phosphor-icons/react/ssr";
import RemoteImage from "@/components/common/RemoteImage";
import type { MembershipTier } from "@/features/home/components/MembershipBadge";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getLandingGymServer, type LandingGymDetail } from "@/lib/api/landing";
import { getMessages } from "@/lib/i18n/server";
import { createAbsoluteUrl, getLocalizedUrl } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import GymHero from "./GymHero";
import LazyGymMap from "./LazyGymMap";
import PlanStack from "./PlanStack";
import WorkHours from "./WorkHours";

interface FitnessCenterDetailsProps {
  slug: string;
}

const rowClass = "flex flex-col gap-2.5 py-6";
const rowTitleClass = "flex items-center gap-2.5 text-lg text-heading";

const TIERS: MembershipTier[] = ["bronze", "silver", "gold", "platinum"];

const toTier = (value: string | null | undefined): MembershipTier => {
  if (value === "silver" || value === "gold" || value === "platinum") {
    return value;
  }
  return "bronze";
};

const accessTiers = (gym: LandingGymDetail): MembershipTier[] => {
  const fromApi = (gym.accessMemberships ?? []).map(toTier);
  if (fromApi.length > 0) {
    return [...new Set(fromApi)].sort(
      (left, right) => TIERS.indexOf(left) - TIERS.indexOf(right),
    );
  }
  const min = TIERS.indexOf(toTier(gym.membership));
  return TIERS.slice(min);
};

const FitnessCenterDetails = async ({ slug }: FitnessCenterDetailsProps) => {
  const { messages, locale } = await getMessages();
  const gym = await getLandingGymServer(locale, slug);
  if (!gym) notFound();

  const name = gym.name;
  const t = messages.centers;
  const address = [gym.location, gym.rayon, gym.city].filter(Boolean).join(", ");
  const hours = gym.workHours;
  const categoryItems = gym.categoryItems?.filter((item) => item.name) ?? [];
  const categoryLabel =
    categoryItems.length > 0
      ? categoryItems.map((item) => item.name).join(" & ")
      : gym.categories.length > 0
        ? gym.categories.join(" & ")
        : gym.category?.trim() || "";
  const description = gym.description?.trim() || "";
  const note = gym.note?.trim() || "";
  const tiers = accessTiers(gym);
  const entryTier = tiers[0] ?? toTier(gym.membership);
  const hasCoords =
    gym.latitude != null &&
    gym.longitude != null &&
    Number.isFinite(gym.latitude) &&
    Number.isFinite(gym.longitude);
  const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    hasCoords ? `${gym.latitude},${gym.longitude}` : `${name}, ${address}`,
  )}`;
  // The cover is the gym's logo and sits beside the name, so the gallery starts with real photos.
  const withoutLogo = gym.galleryImageUrls.filter((url) => url !== gym.coverImageUrl);
  const photos = withoutLogo.length > 0 ? withoutLogo : gym.galleryImageUrls;

  const gymSchema = {
    "@context": "https://schema.org",
    "@type": ["HealthClub", "SportsActivityLocation"],
    name,
    url: getLocalizedUrl(`/fitness-centers/${slug}`, locale),
    image: gym.coverImageUrl ? createAbsoluteUrl(gym.coverImageUrl) : undefined,
    description: description || undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: gym.city ?? "Baku",
      streetAddress: gym.location ?? "",
      addressCountry: "AZ",
    },
    geo: hasCoords
      ? {
          "@type": "GeoCoordinates",
          latitude: gym.latitude,
          longitude: gym.longitude,
        }
      : undefined,
    openingHours: hours.length > 0 ? hours : undefined,
    amenityFeature:
      gym.amenities.length > 0
        ? gym.amenities.map((item) => ({
            "@type": "LocationFeatureSpecification",
            name: item,
          }))
        : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gymSchema) }}
      />
      <GymHero
        images={photos}
        name={name}
        labels={{
          all: t.allPhotos,
          previous: t.previousImage,
          next: t.nextImage,
          close: t.closeFilters,
          pause: t.pausePhotos,
          play: t.playPhotos,
        }}
        back={
          <Link
            href={addLocaleToPathname("/fitness-centers", locale)}
            className="group inline-flex w-fit items-center gap-2 text-base transition-colors duration-300 hover:text-cyan"
          >
            <CaretLeftIcon size={18} className="transition-transform duration-300 motion-safe:group-hover:-translate-x-1" />
            {t.eyebrow}
          </Link>
        }
        title={
          <header className="flex min-w-0 flex-col gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-1000">
            <div className="flex items-center gap-3">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-white md:size-14">
                <RemoteImage src={gym.coverImageUrl || ""} alt="" fill className="object-cover" sizes="56px" />
              </div>
              {categoryLabel && <p className="text-base md:text-lg">{categoryLabel}</p>}
            </div>
            <h1 className="text-3xl leading-tight font-medium text-balance sm:text-4xl md:text-6xl">{name}</h1>
          </header>
        }
      />
      {/* Same edges as the photo above. */}
      <div className="grid gap-3 px-3 pb-16 md:grid-cols-2 md:gap-5 md:px-5 md:pb-24 lg:grid-cols-[minmax(0,1fr)_clamp(380px,36%,560px)] lg:grid-rows-[auto_1fr]">
        <PlanStack
          tiers={tiers}
          href={addLocaleToPathname("/offers", locale)}
          labels={{ title: t.gymAccess, hint: t.gymAccessHint, link: t.viewSubscriptions }}
        />

        {/* One card to read from top to bottom. */}
        <div className="flex flex-col divide-y divide-border-muted rounded-3xl border border-border-muted bg-surface px-5 shadow-[0_12px_32px_rgba(2,22,42,0.06)] md:col-span-2 md:px-10 md:row-start-2 lg:col-span-1 lg:col-start-1 lg:row-span-2 lg:row-start-1 dark:bg-page">
          {address && (
            <section className={rowClass}>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h2 className={rowTitleClass}>
                  <MapPinIcon size={20} className="text-turquoise" />
                  {t.address}
                </h2>
                <a
                  href={directionsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-fit items-center gap-1.5 text-base text-turquoise"
                >
                  {/* The line draws itself from left to right. */}
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                    {t.directions}
                  </span>
                  <ArrowUpRightIcon
                    size={16}
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
              <p className="text-base text-title">{address}</p>
            </section>
          )}
          {hours.length > 0 && (
            <section className={rowClass}>
              <WorkHours lines={hours} titleClassName={rowTitleClass} />
            </section>
          )}
          {gym.amenities.length > 0 && (
            <section className={rowClass}>
              <h2 className={rowTitleClass}>
                <CheckCircleIcon size={20} className="text-turquoise" />
                {t.amenities}
              </h2>
              <p className="text-base leading-7 text-title">{gym.amenities.join(", ")}</p>
            </section>
          )}
          {note && (
            <section className={rowClass}>
              <h2 className={rowTitleClass}>
                <NoteIcon size={20} className="text-turquoise" />
                {t.note}
              </h2>
              <p className="text-base leading-7 text-title">{note}</p>
            </section>
          )}
          {description && (
            <section className={rowClass}>
              <h2 className={rowTitleClass}>
                <InfoIcon size={20} className="text-turquoise" />
                {t.aboutGym}
              </h2>
              <p className="text-base leading-7 text-title">{description}</p>
            </section>
          )}
        </div>
        {hasCoords && <LazyGymMap gyms={[{ ...gym, minEntryMembership: entryTier }]} single />}
      </div>
    </>
  );
};

export default FitnessCenterDetails;
