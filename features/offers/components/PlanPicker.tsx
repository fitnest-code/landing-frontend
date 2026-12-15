"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircleIcon,
  CrownIcon,
  MedalIcon,
  ShieldStarIcon,
  TrophyIcon,
  type Icon,
} from "@phosphor-icons/react";
import { useI18n } from "@/lib/i18n/provider";
import { addLocaleToPathname } from "@/lib/i18n/config";
import {
  MEMBERSHIP_LABELS,
  type MembershipTier,
} from "@/features/home/components/MembershipBadge";
import type { SubscriptionPackage } from "@/features/offers/api/types";
import { formatManat } from "@/features/offers/lib/price";
import { cn } from "@/lib/utils";
import { Stagger } from "@/features/home/components/Reveal";

export const PLAN_DURATIONS = [1, 3, 6, 12] as const;
export type PlanDuration = (typeof PLAN_DURATIONS)[number];

const TIER_ORDER: MembershipTier[] = ["bronze", "silver", "gold", "platinum"];
const POPULAR_TIER: MembershipTier = "platinum";

// Metallic panels built around the tier badge colours.
const TIER_PANEL: Record<MembershipTier, string> = {
  bronze: "bg-[linear-gradient(135deg,#f6e0c8,#d8a673_55%,#e9c6a0)] text-brand",
  silver: "bg-[linear-gradient(135deg,#f3f5f9,#c1cadb_55%,#dfe5ee)] text-brand",
  gold: "bg-[linear-gradient(135deg,#fdf3d3,#f0cd78_55%,#f8e3ab)] text-brand",
  platinum: "bg-[linear-gradient(135deg,#69696d,#3a3a3f_55%,#5b5b5f)] text-white",
};

const TIER_ICON: Record<MembershipTier, Icon> = {
  bronze: MedalIcon,
  silver: ShieldStarIcon,
  gold: TrophyIcon,
  platinum: CrownIcon,
};

const fallbackPlans: Record<
  MembershipTier,
  { price: number; original: number }
> = {
  bronze: { price: 47, original: 55 },
  silver: { price: 72, original: 85 },
  gold: { price: 132, original: 155 },
  platinum: { price: 205, original: 255 },
};

// Matched by id: the API translates names ("Бронза"), ids are the same in every language.
const PACKAGE_ID: Record<MembershipTier, string> = {
  bronze: "1",
  silver: "2",
  gold: "3",
  platinum: "4",
};

const featuresFromOption = (
  option: SubscriptionPackage["options"][number] | undefined,
  fallback: string[],
): string[] => {
  const fromServices = (option?.services ?? [])
    .map((service) => service.service_name?.trim())
    .filter((name): name is string => Boolean(name));
  const fromBenefits = (option?.benefits ?? [])
    .map((benefit) => benefit.description?.trim())
    .filter((description): description is string => Boolean(description));
  const unique = [...new Set([...fromServices, ...fromBenefits])];
  return unique.length > 0 ? unique.slice(0, 6) : fallback;
};

type PlanPickerProps = {
  packages: SubscriptionPackage[];
  initialDuration?: PlanDuration;
};

const PlanPicker = ({
  packages,
  initialDuration = 1,
}: PlanPickerProps) => {
  const { t, locale } = useI18n();
  const highlightId = useId();
  const reduceMotion = useReducedMotion();
  const [duration, setDuration] = useState<PlanDuration>(initialDuration);

  const plans = useMemo(() => {
    return TIER_ORDER.map((tier) => {
      const match = packages.find((pkg) => String(pkg.package_id) === PACKAGE_ID[tier]);
      const option = match?.options.find(
        (item) => item.duration_months === duration,
      );
      const defaultFeatures =
        t.home.planFeatures[tier] ?? t.home.planFeatures.bronze;
      const months = option?.duration_months ?? duration;
      const effectiveTotal = option?.price.effective;
      const baseTotal = option?.price.base;
      // Show the full total price for the selected duration (not per-month),
      // so switching 1/3/6/12 visibly changes the amount.
      const price =
        effectiveTotal != null
          ? Math.round(effectiveTotal)
          : fallbackPlans[tier].price * months;
      const original =
        baseTotal != null
          ? Math.round(baseTotal)
          : fallbackPlans[tier].original * months;
      const savings = Math.max(0, original - price);

      return {
        tier,
        price,
        original,
        savings,
        visits: option?.visit_limit,
        features: featuresFromOption(option, defaultFeatures),
      };
    });
  }, [packages, duration, t.home.planFeatures]);

  return (
    <div className="flex flex-col items-center gap-12">
      <div
        role="group"
        aria-label={t.home.plansEyebrow}
        className="grid w-full max-w-[480px] grid-cols-4 rounded-full bg-black/[0.04] p-1.5 dark:bg-white/5"
      >
        {PLAN_DURATIONS.map((month) => (
          <button
            key={month}
            type="button"
            aria-pressed={duration === month}
            onClick={() => setDuration(month)}
            className={cn(
              "relative h-11 cursor-pointer rounded-full text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan sm:text-base",
              duration === month
                ? "text-white dark:text-brand"
                : "text-heading hover:text-desc-2 dark:hover:text-cyan",
            )}
          >
            {duration === month && (
              // One shared element: it slides from the old option to the new one.
              <motion.span
                aria-hidden
                layoutId={highlightId}
                transition={
                  reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }
                }
                className="absolute inset-0 rounded-full bg-brand shadow-md dark:bg-cyan"
              />
            )}
            <span className="relative">
              {month} {t.home.monthShort}
            </span>
            {month === 12 && (
              <span className="pointer-events-none absolute -top-4 right-0 rounded-full bg-energy px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap text-brand-navy">
                {t.home.bestValue}
              </span>
            )}
          </button>
        ))}
      </div>

      <Stagger
        className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        variant="rise"
        delay={0.1}
      >
        {plans.map((plan) => {
          const popular = plan.tier === POPULAR_TIER;
          const TierIcon = TIER_ICON[plan.tier];

          return (
            <article
              key={plan.tier}
              className={cn(
                "relative flex h-full flex-col rounded-3xl border bg-surface p-2.5 transition-[translate,box-shadow,border-color] duration-300 hover:border-cyan motion-safe:hover:-translate-y-1.5 dark:bg-page",
                popular
                  ? "border-cyan shadow-[0_24px_60px_rgba(0,157,166,0.25)]"
                  : "border-border-muted shadow-[0_12px_32px_rgba(2,22,42,0.06)] hover:shadow-[0_24px_48px_rgba(2,22,42,0.12)]",
              )}
            >
              {popular && (
                <span className="absolute -top-4 right-6 z-10 rotate-[-2deg] rounded-full bg-cyan px-4 py-1.5 text-sm font-medium text-brand shadow-lg">
                  {t.home.mostPopular}
                </span>
              )}

              <div className={cn("relative overflow-hidden rounded-[1.125rem] p-5", TIER_PANEL[plan.tier])}>
                <TierIcon
                  aria-hidden
                  weight="duotone"
                  className="absolute -right-5 -bottom-5 size-32 opacity-20"
                />
                <div className="relative">
                  <h3 className="flex items-center gap-2 text-2xl">
                    <TierIcon aria-hidden weight="fill" size={24} />
                    {MEMBERSHIP_LABELS[plan.tier]}
                  </h3>
                  <p className="mt-1 min-h-6 text-base">
                    {plan.visits ? `${plan.visits} ${t.home.entry}` : null}
                  </p>
                  {/* Keeps its height without a discount, so prices line up across cards. */}
                  <p className="mt-6 flex min-h-6 items-center gap-2 text-sm">
                    {plan.savings > 0 && (
                      <>
                        <del>{formatManat(plan.original)} ₼</del>
                        <span className="rounded-full bg-white px-2 py-0.5 font-medium text-success-600">
                          {formatManat(plan.savings)} ₼ {t.home.savingsLabel}
                        </span>
                      </>
                    )}
                  </p>
                  <p className="flex items-baseline gap-2">
                    <span className="text-4xl font-medium">{formatManat(plan.price)} ₼</span>
                    <span className="text-base">
                      / {duration} {t.home.monthShort}
                    </span>
                  </p>
                </div>
              </div>

              <ul className="flex flex-1 flex-col gap-3 px-3 py-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm leading-5 text-ink">
                    <CheckCircleIcon aria-hidden size={20} className="shrink-0 text-desc-2 dark:text-cyan" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={addLocaleToPathname(`/fitness-centers?membership=${plan.tier}`, locale)}
                className={cn(
                  "flex min-h-12 items-center justify-center rounded-full px-4 py-2 text-center text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
                  popular
                    ? "bg-cyan text-brand hover:bg-brand hover:text-white dark:hover:bg-white dark:hover:text-brand"
                    : "bg-page text-heading hover:bg-cyan hover:text-brand dark:bg-white/10",
                )}
              >
                {t.offers.includedGyms}
              </Link>
            </article>
          );
        })}
      </Stagger>
    </div>
  );
};

export default PlanPicker;
