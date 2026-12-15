import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CaretLeftIcon,
  CheckCircleIcon,
  InfoIcon,
  MapPinIcon,
  NoteIcon,
} from "@phosphor-icons/react/ssr";
import Container from "@/components/common/Container";
import RemoteImage from "@/components/common/RemoteImage";
import {
  MEMBERSHIP_LABELS,
  TIER_ICON,
  TIER_SURFACE,
  type MembershipTier,
} from "@/features/home/components/MembershipBadge";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getLandingGymServer, type LandingGymDetail } from "@/lib/api/landing";
import { getMessages } from "@/lib/i18n/server";
import { createAbsoluteUrl, getLocalizedUrl } from "@/lib/seo";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { notFound } from "next/navigation";
import FitnessGallery from "./FitnessGallery";
import LazyGymMap from "./LazyGymMap";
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
  const lowestTier = MEMBERSHIP_LABELS[entryTier];
  const TierIcon = TIER_ICON[entryTier];
  const accessHint = (
    tiers.length > 1 ? t.gymAccessHint : t.gymAccessHintSingle
  ).replace("{tier}", lowestTier);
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
    <Container className="flex flex-col gap-8 pt-8 pb-16 md:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gymSchema) }}
      />
      <Link
        href={addLocaleToPathname("/fitness-centers", locale)}
        className="group inline-flex w-fit items-center gap-2 text-base text-title transition-colors duration-300 hover:text-turquoise"
      >
        <CaretLeftIcon size={18} className="transition-transform duration-300 motion-safe:group-hover:-translate-x-1" />
        {t.eyebrow}
      </Link>

      <header className="flex items-center gap-4 sm:gap-6">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-3xl border border-border-muted bg-surface sm:size-28">
          <RemoteImage src={gym.coverImageUrl || ""} alt="" fill className="object-cover" sizes="112px" />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <h1 className="text-2xl leading-tight text-balance text-heading sm:text-4xl md:text-5xl">{name}</h1>
          {categoryLabel && <p className="text-base text-turquoise sm:text-lg">{categoryLabel}</p>}
        </div>
      </header>

      {photos.length > 0 && (
        <FitnessGallery
          images={photos}
          name={name}
          labels={{ all: t.allPhotos, previous: t.previousImage, next: t.nextImage, close: t.closeFilters }}
        />
      )}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-[auto_1fr]">
        {/* Same shape, colours and icon as the plan's pricing card. */}
        <section
          className={cn(
            "relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl p-6 lg:col-start-2",
            TIER_SURFACE[entryTier],
          )}
        >
          <TierIcon aria-hidden weight="duotone" className="absolute -top-5 -right-6 size-36 opacity-20" />
          <div className="relative flex flex-col gap-2">
            <h2 className="text-base">{t.gymAccess}</h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {tiers.map((tier) => {
                const Icon = TIER_ICON[tier];
                return (
                  <li key={tier} className="flex items-center gap-2 text-2xl">
                    <Icon aria-hidden weight="fill" size={24} />
                    {MEMBERSHIP_LABELS[tier]}
                  </li>
                );
              })}
            </ul>
            <p className="max-w-72 text-base">{accessHint}</p>
          </div>
          <Link
            href={addLocaleToPathname("/offers", locale)}
            className="group relative flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-2 text-center text-base font-medium text-brand transition-colors duration-300 hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
          >
            {t.viewSubscriptions}
            <ArrowRightIcon
              size={18}
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </section>

        {/* One card to read from top to bottom. */}
        <div className="flex flex-col divide-y divide-border-muted rounded-3xl border border-border-muted bg-surface px-5 shadow-[0_12px_32px_rgba(2,22,42,0.06)] sm:px-8 md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-1 lg:row-span-2 lg:row-start-1 dark:bg-page">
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
    </Container>
  );
};

export default FitnessCenterDetails;
