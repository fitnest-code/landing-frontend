"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRightIcon, MapPinIcon } from "@phosphor-icons/react";
import { MEMBERSHIP_LABELS, TIER_ICON } from "@/features/home/components/MembershipBadge";
import { gymCategory, type LandingGym } from "@/lib/api/landing";
import { useI18n } from "@/lib/i18n/provider";
import PhotoStrip from "./PhotoStrip";

/** One gym across the whole row, with its photos. */
const FitnessCenterBigCard = ({ gym, href }: { gym: LandingGym; href: string }) => {
  const { t } = useI18n();
  const photos = gym.photoUrls.length > 0 ? gym.photoUrls : [gym.coverImageUrl];

  return (
    <article className="grid gap-2 rounded-3xl border border-border-muted bg-surface p-2.5 shadow-[0_12px_32px_rgba(2,22,42,0.06)] lg:grid-cols-[1.7fr_1fr] dark:bg-page">
      <PhotoStrip photos={photos} name={gym.name} href={href} />

      <div className="flex min-w-0 flex-col items-start gap-5 p-4 sm:p-6 xl:p-8">
        <div className="flex max-w-full flex-col gap-2">
          <p className="truncate text-sm text-turquoise">{gymCategory(gym) || " "}</p>
          <h3 className="text-2xl leading-tight text-balance text-heading md:text-3xl">{gym.name}</h3>
          <p className="flex items-start gap-1.5 text-sm text-title">
            <MapPinIcon size={16} className="mt-0.5 shrink-0" aria-hidden />
            {[gym.location, gym.rayon, gym.city].filter(Boolean).join(", ") || "-"}
          </p>
        </div>

        {gym.summary && <p className="line-clamp-4 text-base leading-7 text-desc-2 dark:text-title">{gym.summary}</p>}

        <div className="mt-auto flex flex-col gap-3">
          <p className="text-sm text-title">{t.centers.gymAccess}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-heading">
            {gym.accessMemberships.map((tier) => (
              <li key={tier} className="flex items-center gap-1.5">
                <HugeiconsIcon aria-hidden icon={TIER_ICON[tier].icon} size={20} className="shrink-0" />
                {MEMBERSHIP_LABELS[tier]}
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={href}
          aria-label={`${gym.name}: ${t.home.details}`}
          className="flex h-12 items-center gap-2 rounded-xl bg-cyan px-6 text-base font-medium text-brand transition-colors hover:bg-cyan/80 dark:hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
        >
          {t.home.details}
          <ArrowUpRightIcon size={18} weight="bold" aria-hidden />
        </Link>
      </div>
    </article>
  );
};

export default FitnessCenterBigCard;
