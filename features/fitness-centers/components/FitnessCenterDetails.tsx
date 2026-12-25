import {
  ArrowLeft01Icon,
  ArrowUpRight01Icon,
  Dumbbell01Icon,
  InformationCircleIcon,
  Location01Icon,
  Note01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import RemoteImage from "@/components/common/RemoteImage";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { gymPhotos } from "@/lib/api/landing";
import { getLandingGym } from "@/lib/api/landing-server";
import { getMessages } from "@/lib/i18n/server";
import { createAbsoluteUrl, getLocalizedUrl, toJsonLd } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import { gymCardClass, gymGridClass } from "../lib/gym-page";
import GymHero from "./GymHero";
import LazyGymMap from "./LazyGymMap";
import PlanServices from "./PlanServices";
import PlanStack from "./PlanStack";
import SectionTitle from "./SectionTitle";
import WorkHours from "./WorkHours";

interface FitnessCenterDetailsProps {
  slug: string;
}

const rowClass = "flex flex-col gap-2.5 py-6";

const FitnessCenterDetails = async ({ slug }: FitnessCenterDetailsProps) => {
  const { messages, locale } = await getMessages();
  const gym = await getLandingGym(locale, slug);
  if (!gym) notFound();

  const name = gym.name;
  const t = messages.centers;
  const address = [gym.location, gym.rayon, gym.city].filter(Boolean).join(", ");
  const hours = gym.workHours;
  const categoryLabel = gym.categories.map((category) => category.name).join(" · ");
  const description = gym.description?.trim() || "";
  const note = gym.note?.trim() || "";
  const hasCoords =
    gym.latitude != null &&
    gym.longitude != null &&
    Number.isFinite(gym.latitude) &&
    Number.isFinite(gym.longitude);
  const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    hasCoords ? `${gym.latitude},${gym.longitude}` : `${name}, ${address}`,
  )}`;
  const photos = gymPhotos(gym);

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
        dangerouslySetInnerHTML={{ __html: toJsonLd(gymSchema) }}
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
            <HugeiconsIcon aria-hidden icon={ArrowLeft01Icon} size={20} className="transition-transform duration-300 motion-safe:group-hover:-translate-x-1" />
            {t.eyebrow}
          </Link>
        }
        title={
          <header className="flex min-w-0 items-center gap-4 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-1000 md:gap-6">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-white md:size-24 md:rounded-3xl">
              <RemoteImage src={gym.coverImageUrl || ""} alt="" fill className="object-cover" sizes="96px" />
            </div>
            <div className="flex min-w-0 flex-col gap-1 md:gap-2">
              <h1 className="text-2xl leading-tight font-medium text-balance sm:text-4xl md:text-5xl">{name}</h1>
              {categoryLabel && <p className="text-base text-white/85 md:text-lg">{categoryLabel}</p>}
            </div>
          </header>
        }
      />
      {/* Same edges as the photo above. */}
      <div className={gymGridClass}>
        <PlanStack
          tiers={gym.accessMemberships}
          href={addLocaleToPathname("/offers", locale)}
          labels={{ title: t.gymAccess, link: t.viewSubscriptions, notIncluded: t.planNotIncluded }}
        />

        {/* One card to read from top to bottom. */}
        <div className={cn(gymCardClass, "flex flex-col divide-y divide-border-muted px-5 md:col-span-2 md:px-10 md:row-start-2 lg:col-span-1 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start")}>
          {address && (
            <section className={rowClass}>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <SectionTitle icon={Location01Icon}>{t.address}</SectionTitle>
                <a
                  href={directionsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-fit items-center gap-1.5 text-base text-teal-ink"
                >
                  {/* The line draws itself from left to right. */}
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                    {t.directions}
                  </span>
                  <HugeiconsIcon
                    aria-hidden
                    icon={ArrowUpRight01Icon}
                    size={18}
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
              <p className="text-base text-title">{address}</p>
            </section>
          )}
          {hours.length > 0 && (
            <section className={rowClass}>
              <WorkHours lines={hours} byGender={gym.workHoursByGender} />
            </section>
          )}
          {gym.planServices?.some((plan) => plan.services.length > 0) ? (
            <section className={rowClass}>
              <PlanServices
                plans={gym.planServices}
                labels={{ title: t.amenities, count: t.planServices, included: t.planIncluded, notIncluded: t.planNotIncluded }}
              />
            </section>
          ) : gym.amenities.length > 0 && (
            <section className={rowClass}>
              <SectionTitle icon={Dumbbell01Icon}>{t.amenities}</SectionTitle>
              <p className="text-base leading-7 text-title">{gym.amenities.join(", ")}</p>
            </section>
          )}
          {note && (
            <section className={rowClass}>
              <SectionTitle icon={Note01Icon}>{t.note}</SectionTitle>
              <p className="text-base leading-7 text-title">{note}</p>
            </section>
          )}
          {description && (
            <section className={rowClass}>
              <SectionTitle icon={InformationCircleIcon}>{t.aboutGym}</SectionTitle>
              <p className="text-base leading-7 text-title">{description}</p>
            </section>
          )}
        </div>
        {hasCoords && <LazyGymMap places={[{ ...gym, id: gym.gymId }]} />}
      </div>
    </>
  );
};

export default FitnessCenterDetails;
