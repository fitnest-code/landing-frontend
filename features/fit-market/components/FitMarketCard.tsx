"use client";

import { ClockIcon, InstagramLogoIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react";
import CardPicture from "@/components/common/CardPicture";
import type { LandingPackage, LandingStore, MembershipTier } from "@/lib/api/landing";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import { planDiscounts } from "../lib/stores";
import DiscountStack from "./DiscountStack";

const actionClass =
  "grid size-11 place-items-center rounded-xl bg-black/[0.05] text-heading transition-colors duration-300 hover:bg-cyan hover:text-brand focus-visible:outline-2 focus-visible:outline-cyan dark:bg-white/[0.08] dark:hover:bg-cyan dark:hover:text-brand";

type FitMarketCardProps = {
  store: LandingStore;
  packages: LandingPackage[];
  /** The plan picked above the list: the card then shows that plan's discount. */
  membership?: MembershipTier | "";
  /** One card across the whole row, the picture first and large. */
  big?: boolean;
  /** Opened from a pin: a narrower card, as tall as its text. */
  onMap?: boolean;
};

const FitMarketCard = ({ store, packages, membership = "", big = false, onMap = false }: FitMarketCardProps) => {
  const { t } = useI18n();
  const plans = planDiscounts(store, packages);
  const picked = plans.find(({ tier }) => tier === membership);
  const percents = picked
    ? [picked.percent]
    : [...new Set(store.discounts.map((discount) => parseInt(discount, 10)))].filter(Boolean).sort((a, b) => a - b);
  const address = [store.addressText, store.rayon, store.city].filter(Boolean).join(", ");

  return (
    <article
      className={cn(
        // Same frame as the gym cards.
        "group relative flex h-full gap-4 sm:h-64 rounded-3xl border border-border-muted bg-surface p-2.5 pl-5 shadow-[0_12px_32px_rgba(2,22,42,0.06)] transition-shadow duration-500 hover:shadow-[0_28px_56px_rgba(2,22,42,0.14)] dark:bg-page dark:hover:bg-surface",
        big && "max-sm:flex-col-reverse sm:h-96 sm:flex-row-reverse sm:gap-8 sm:pr-8 sm:pl-2.5 max-sm:gap-0 max-sm:p-2.5",
        onMap && "sm:h-auto dark:bg-surface",
      )}
    >
      <div className={cn("flex min-w-0 flex-1 flex-col items-start gap-1.5 py-2.5 max-sm:min-h-44", big && "max-sm:p-3 sm:gap-3 sm:py-6")}>
        <h3 title={store.name} className={cn("line-clamp-2 shrink-0 text-xl leading-snug text-heading", !onMap && "sm:line-clamp-1", big && "text-2xl sm:line-clamp-2 md:text-3xl")}>{store.name}</h3>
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
        <div className="mt-auto flex w-full items-end justify-between gap-3 pt-3">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
            {percents.length > 0 && (
              <p className="text-sm text-title">
                <span className="mr-1.5 text-[1.75rem] leading-none font-medium whitespace-nowrap text-heading">
                  {percents.length > 1 && `${percents[0]}–`}
                  {percents.at(-1)}%
                </span>
                {t.fitMarket.discount}
              </p>
            )}
            {plans.length > 0 && <DiscountStack plans={plans} picked={membership} />}
          </div>
          {/* The last button stands on the same line as the plans. Phones: side by side under the picture, at its right edge. */}
          <div
            className={cn(
              "flex shrink-0 gap-2",
              !big && "flex-col max-sm:absolute max-sm:right-2.5 max-sm:bottom-5 max-sm:flex-row",
            )}
          >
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
      </div>
      <div className={cn("relative w-28 shrink-0 overflow-hidden rounded-[1.125rem] bg-page max-sm:aspect-square max-sm:self-start sm:w-48 lg:max-xl:w-40", big && "max-sm:aspect-[4/3] max-sm:w-full sm:w-1/2", onMap && "sm:w-40")}>
        <CardPicture src={store.coverImageUrl} sizes={big ? "(min-width: 40rem) 50vw, 100vw" : undefined} />
        {store.isNew && (
          // On the map the close button stands in the right corner.
          <span className={cn("absolute top-2.5 rounded-md bg-cyan px-2.5 py-1 text-sm leading-none font-medium text-brand", onMap ? "left-2.5" : "right-2.5")}>
            {t.fitMarket.newBadge}
          </span>
        )}
      </div>
    </article>
  );
};

export default FitMarketCard;
