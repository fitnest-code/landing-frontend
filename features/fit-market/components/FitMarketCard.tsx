"use client";

import { ClockIcon, InstagramLogoIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react";
import RemoteImage from "@/components/common/RemoteImage";
import MembershipBadge from "@/features/home/components/MembershipBadge";
import type { LandingStore, MembershipTier } from "@/lib/api/landing";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import { planDiscounts } from "../lib/stores";

const actionClass =
  "grid size-11 place-items-center rounded-full bg-black/[0.05] text-heading transition-colors duration-300 hover:bg-cyan hover:text-brand focus-visible:outline-2 focus-visible:outline-cyan dark:bg-white/[0.08] dark:hover:bg-cyan dark:hover:text-brand";

type FitMarketCardProps = {
  store: LandingStore;
  /** The plan picked above the list: the card then shows that plan's discount. */
  membership?: MembershipTier | "";
  className?: string;
};

const FitMarketCard = ({ store, membership = "", className }: FitMarketCardProps) => {
  const { t } = useI18n();
  const plans = planDiscounts(store);
  const picked = plans.find(({ tier }) => tier === membership);
  const percents = picked
    ? [picked.percent]
    : [...new Set(store.discounts.map((discount) => parseInt(discount, 10)))].filter(Boolean).sort((a, b) => a - b);
  const samePercent = new Set(plans.map(({ percent }) => percent)).size === 1;
  const address = [store.addressText, store.rayon, store.city].filter(Boolean).join(", ");

  return (
    <article
      className={cn(
        // Same frame as the gym cards.
        "group relative flex h-full gap-4 rounded-3xl border border-border-muted bg-surface p-2.5 pl-5 shadow-[0_12px_32px_rgba(2,22,42,0.06)] transition-shadow duration-500 hover:shadow-[0_28px_56px_rgba(2,22,42,0.14)] dark:bg-page dark:hover:bg-surface",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 py-2.5 max-sm:min-h-44">
        <h3 className="line-clamp-2 text-xl leading-snug text-heading">{store.name}</h3>
        {address && (
          <p className="flex max-w-full items-start gap-1.5 text-sm text-title">
            <MapPinIcon size={16} className="mt-0.5 shrink-0" />
            <span className="line-clamp-2">{address}</span>
          </p>
        )}
        {store.workHoursText && (
          <p className="flex items-center gap-1.5 text-sm text-title">
            <ClockIcon size={16} className="shrink-0" />
            {store.workHoursText}
          </p>
        )}
        <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-3 pt-3">
          {percents.length > 0 && (
            <p className="text-sm text-title">
              <span className="mr-1.5 text-[1.75rem] leading-none font-medium text-heading">
                {percents.length > 1 && `${percents[0]}–`}
                {percents.at(-1)}%
              </span>
              {t.fitMarket.discount}
            </p>
          )}
          {/* Phones: under the picture. */}
          <div className="flex gap-2 max-sm:absolute max-sm:right-2.5 max-sm:bottom-2.5">
            {store.phone && (
              <a
                href={`tel:${store.phone.replace(/[^\d+]/g, "")}`}
                aria-label={`${store.name}: ${store.phone}`}
                title={store.phone}
                className={actionClass}
              >
                <PhoneIcon size={20} aria-hidden />
              </a>
            )}
            {store.socialUrl && (
              <a
                href={store.socialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${store.name}: Instagram`}
                title="Instagram"
                className={actionClass}
              >
                <InstagramLogoIcon size={20} aria-hidden />
              </a>
            )}
          </div>
        </div>
        {plans.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {plans.map(({ tier, percent }) => (
              // The percent is repeated only when plans differ.
              <MembershipBadge key={tier} tier={tier} discount={samePercent ? undefined : `${percent}%`} />
            ))}
          </div>
        )}
      </div>
      <div className="relative w-28 shrink-0 overflow-hidden rounded-[1.125rem] bg-page max-sm:aspect-square max-sm:self-start sm:min-h-44 sm:w-48">
        <RemoteImage
          src={store.coverImageUrl || ""}
          alt=""
          fill
          className="object-cover transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-105"
          sizes="192px"
        />
        {store.isNew && (
          <span className="absolute top-2.5 right-2.5 rounded-full bg-cyan px-2.5 py-1 text-sm leading-none font-medium text-brand">
            {t.fitMarket.newBadge}
          </span>
        )}
      </div>
    </article>
  );
};

export default FitMarketCard;
