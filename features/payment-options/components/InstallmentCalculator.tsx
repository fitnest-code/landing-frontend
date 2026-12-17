"use client";

import { useId, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { motion, useReducedMotion } from "framer-motion";
import RollingNumber from "@/components/animation/RollingNumber";
import PillGroup from "@/components/common/PillGroup";
import {
  MEMBERSHIP_LABELS,
  TIER_FACE,
  TIER_ICON,
  TIER_SURFACE,
  type MembershipTier,
} from "@/features/home/components/MembershipBadge";
import type { LandingPackage } from "@/lib/api/landing";
import { formatManat } from "@/features/offers/lib/price";
import { PACKAGE_ID, TIER_ORDER } from "@/features/offers/lib/tiers";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import PaymentRing from "./PaymentRing";

type InstallmentCalculatorProps = {
  title: string;
  description: string;
  termLabel: string;
  commissionLabel: string;
  /** Terms the bank offers, in months. All of them are commission-free. */
  months: readonly number[];
  /** The bank's colours, behind the result. */
  background: string;
  packages: LandingPackage[];
};

/** Splits a real plan price into equal monthly payments: the choices on the left, the result on the right. */
const InstallmentCalculator = ({
  title,
  description,
  termLabel,
  commissionLabel,
  months,
  background,
  packages,
}: InstallmentCalculatorProps) => {
  const { t: messages } = useI18n();
  const t = messages.paymentOptions.calculator;
  const { monthShort } = messages.home;
  const highlightId = useId();
  const reduceMotion = useReducedMotion();
  const [term, setTerm] = useState(months[months.length - 1]);

  const priceOf = (tier: MembershipTier) =>
    packages
      .find((item) => item.packageId === PACKAGE_ID[tier])
      ?.options.find((option) => option.durationMonths === term)?.price;

  const tiers = TIER_ORDER.filter((tier) => packages.some((item) => item.packageId === PACKAGE_ID[tier]));
  const [chosen, setChosen] = useState<MembershipTier>(tiers.includes("gold") ? "gold" : tiers[0]);
  const total = priceOf(chosen);

  return (
    <div className="grid overflow-hidden rounded-3xl bg-surface shadow-[0_24px_64px_rgba(2,22,42,0.08)] lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-8 p-6 sm:p-10 xl:p-14">
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-medium text-heading md:text-3xl">{title}</h3>
          <p className="text-base leading-7 text-pretty text-desc-2 dark:text-title">{description}</p>
        </div>

        <PillGroup
          label={termLabel}
          value={term}
          onChange={setTerm}
          options={months.map((value) => ({ value, label: `${value} ${monthShort}` }))}
        />

        {tiers.length > 0 && (
          <div role="group" aria-label={t.plan} className="flex flex-col gap-1">
            {tiers.map((tier) => {
              const selected = tier === chosen;
              const price = priceOf(tier);
              return (
                <button
                  key={tier}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setChosen(tier)}
                  className={cn(
                    "relative flex min-h-16 cursor-pointer items-center gap-4 rounded-2xl px-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
                    selected ? TIER_FACE[tier].name : "text-heading hover:bg-black/[0.04] dark:hover:bg-white/5",
                  )}
                >
                  {selected && (
                    // One shared element: it slides from the old plan to the new one.
                    <motion.span
                      aria-hidden
                      layoutId={highlightId}
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                      className={cn("absolute inset-0 rounded-2xl", TIER_SURFACE[tier])}
                    />
                  )}
                  <HugeiconsIcon
                    aria-hidden
                    icon={TIER_ICON[tier].icon}
                    size={24}
                    className={cn("relative shrink-0", selected && TIER_ICON[tier].color)}
                  />
                  <span className="relative text-lg font-medium">{MEMBERSHIP_LABELS[tier]}</span>
                  {price != null && (
                    <span className="relative ml-auto whitespace-nowrap">
                      <span className="text-lg font-medium">{formatManat(price / term)} ₼</span>
                      <span className="text-sm"> / {monthShort}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className={cn("flex flex-col justify-center gap-10 p-6 py-10 text-white sm:p-10 xl:p-14", background)}>
        <PaymentRing count={term}>
          {total != null && (
            <p aria-live="polite">
              <span className="text-5xl font-medium whitespace-nowrap">
                <RollingNumber value={total / term} /> ₼
              </span>
              <span className="block pt-1 text-lg text-white/85">/ {monthShort}</span>
            </p>
          )}
          {term > 1 && <p className="text-base text-white/85">{t.payments.replace("{n}", String(term))}</p>}
        </PaymentRing>

        <div className="flex flex-col gap-4">
          <dl className="grid grid-cols-2 divide-x divide-white/25 text-center">
            {[
              [commissionLabel, "0%"],
              ...(total != null ? [[t.total, `${formatManat(total)} ₼`]] : []),
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse gap-1 px-4 only:col-span-2">
                <dt className="text-sm text-white/85">{label}</dt>
                <dd className="text-2xl font-medium md:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
          {total != null && (
            <p className="text-center text-sm text-white/85">{t.basis.replace("{n}", String(term))}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default InstallmentCalculator;
