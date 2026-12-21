"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight02Icon, FavouriteIcon, SaleTag01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import RollingNumber from "@/components/animation/RollingNumber";
import PillGroup from "@/components/common/PillGroup";
import { useI18n } from "@/lib/i18n/provider";
import { addLocaleToPathname } from "@/lib/i18n/config";
import {
  MEMBERSHIP_LABELS,
  MetalFace,
  TIER_SURFACE,
} from "@/features/home/components/MembershipBadge";
import type { LandingPackage } from "@/lib/api/landing";
import { planFeatures } from "@/features/offers/lib/plan-feature";
import { packageOf, TIER_ORDER } from "@/features/offers/lib/tiers";
import { formatManat } from "@/features/offers/lib/price";
import { cn } from "@/lib/utils";
import { Stagger } from "@/features/home/components/Reveal";

export const PLAN_DURATIONS = [1, 3, 6, 12] as const;
export type PlanDuration = (typeof PLAN_DURATIONS)[number];

/** A small orange label for the best-value period. */
const Tag = ({ icon, className, children }: { icon: IconSvgElement; className?: string; children: string }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1 rounded-full bg-energy font-semibold whitespace-nowrap text-white shadow-[0_4px_10px_rgba(255,106,66,0.35)]",
      className,
    )}
  >
    <HugeiconsIcon aria-hidden icon={icon} size={14} strokeWidth={2.2} className="text-white" />
    {children}
  </span>
);

/** Enough to show what sets the plans apart; the rest opens on request. */
const SHOWN_FEATURES = 8;

const PlanFeatures = ({ features }: { features: ReturnType<typeof planFeatures> }) => {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const hidden = features.length - SHOWN_FEATURES;

  return (
    <div className="flex flex-1 flex-col items-start gap-3 pt-5 pb-7">
      <ul className="flex flex-col gap-3">
        {(expanded ? features : features.slice(0, SHOWN_FEATURES)).map(({ text, icon }) => (
          <li key={text} className="flex items-start gap-3 text-sm leading-5 text-ink">
            <HugeiconsIcon aria-hidden icon={icon} size={20} className="shrink-0 text-title" />
            {text}
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="cursor-pointer rounded py-1 pl-8 text-sm font-medium text-desc-2 underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-cyan dark:text-white"
        >
          {expanded ? t.offers.lessFeatures : t.offers.moreFeatures.replace("{n}", String(hidden))}
        </button>
      )}
    </div>
  );
};

type PlanPickerProps = {
  packages: LandingPackage[];
  initialDuration?: PlanDuration;
};

const PlanPicker = ({
  packages,
  initialDuration = 1,
}: PlanPickerProps) => {
  const { t, locale } = useI18n();
  const [duration, setDuration] = useState<PlanDuration>(initialDuration);

  const plans = useMemo(() => {
    return TIER_ORDER.flatMap((tier) => {
      const match = packageOf(packages, tier);
      // Not on sale. With no packages at all the API is down: still show the plans, without prices.
      if (packages.length > 0 && !match) return [];
      const option = match?.options.find((item) => item.durationMonths === duration);

      return {
        tier,
        // The full total for the chosen period, not per month.
        price: option?.price,
        original: option?.basePrice ?? 0,
        savings: option ? Math.max(0, option.basePrice - option.price) : 0,
        visits: option?.visitLimit,
        popular: match?.popular === true,
        features: planFeatures(match?.benefits.length ? [...new Set(match.benefits)] : t.home.planFeatures[tier]),
      };
    });
  }, [packages, duration, t.home.planFeatures]);
  const hasSavings = plans.some((plan) => plan.savings > 0);

  return (
    <div className="flex flex-col items-center gap-14 md:gap-16">
      <PillGroup
        label={t.home.plansEyebrow}
        value={duration}
        onChange={setDuration}
        className="max-w-[480px]"
        options={PLAN_DURATIONS.map((month) => ({
          value: month,
          label: `${month} ${t.home.monthShort}`,
          tag: month === 12 && (
            <Tag icon={SaleTag01Icon} className="pointer-events-none absolute -top-3 -right-2 py-0.5 pr-2.5 pl-2 text-[11px]">
              {t.home.bestValue}
            </Tag>
          ),
        }))}
      />

      <Stagger
        className="grid w-full grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-4"
        variant="rise"
        delay={0.1}
      >
        {plans.map((plan) => {
          return (
            <article
              key={plan.tier}
              className="group relative flex h-full flex-col"
            >
              {/* The most chosen plan: a tab on the card's top edge, taking no room, so the cards stay level. */}
              {plan.popular && (
                <p className="absolute bottom-full left-1/2 flex h-8 -translate-x-1/2 items-center gap-1.5 rounded-t-xl bg-brand px-4 text-xs font-semibold whitespace-nowrap text-white dark:bg-cyan dark:text-brand">
                  <HugeiconsIcon aria-hidden icon={FavouriteIcon} size={14} strokeWidth={2.2} className="text-energy dark:text-brand" />
                  {t.home.mostPopular}
                </p>
              )}
              <div
                className={cn(
                  "relative aspect-[1.586] overflow-hidden rounded-2xl shadow-[0_16px_32px_-12px_rgba(2,22,42,0.35)]",
                  TIER_SURFACE[plan.tier],
                  plan.popular && "ring-2 ring-brand dark:ring-cyan",
                )}
              >
                <MetalFace tier={plan.tier} as="h3" />
              </div>

              <div className="border-b border-border-muted pt-7 pb-5 text-heading">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  {plan.price != null && <p className="whitespace-nowrap">
                    <span className="text-3xl font-medium"><RollingNumber value={plan.price} /> ₼</span>
                    <span className="text-sm"> / <RollingNumber value={duration} /> {t.home.monthShort}</span>
                  </p>}
                  {plan.visits ? <p className="text-sm"><RollingNumber value={plan.visits} /> {t.home.entry}</p> : null}
                </div>
                {/* If any plan has a discount, all keep the row, so the lists line up across cards. */}
                {hasSavings && (
                  <p className="mt-2 flex min-h-6 items-center gap-2 text-sm">
                    {plan.savings > 0 && (
                      <>
                        <del className="opacity-60">{formatManat(plan.original)} ₼</del>
                        <span className="rounded-full bg-success-300/15 px-2.5 py-0.5 font-medium text-success-400 dark:bg-success-300/15 dark:text-success-200">
                          {formatManat(plan.savings)} ₼ {t.home.savingsLabel}
                        </span>
                      </>
                    )}
                  </p>
                )}
              </div>

              <PlanFeatures features={plan.features} />

              <Link
                href={addLocaleToPathname(`/fitness-centers?membership=${plan.tier}`, locale)}
                className="group/link flex min-h-12 items-center justify-center rounded-xl bg-brand/[0.06] px-4 py-2 text-center text-base font-medium text-heading transition-colors duration-300 hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan dark:bg-white/10 dark:hover:bg-white dark:hover:text-brand"
              >
                {t.offers.includedGyms}
                {/* Tells the four equal links apart for screen readers. */}
                <span className="sr-only">: {MEMBERSHIP_LABELS[plan.tier]}</span>
                {/* Takes no room until the button is hovered, then slides in after the text. */}
                <HugeiconsIcon
                  aria-hidden
                  icon={ArrowRight02Icon}
                  size={20}
                  className="w-0 -translate-x-2 opacity-0 transition-all duration-300 group-hover/link:ml-2 group-hover/link:w-5 group-hover/link:translate-x-0 group-hover/link:opacity-100 motion-reduce:transition-none"
                />
              </Link>
            </article>
          );
        })}
      </Stagger>
    </div>
  );
};

export default PlanPicker;
