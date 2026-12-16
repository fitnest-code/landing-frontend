"use client";

import { useState } from "react";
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
import type { SubscriptionPackage } from "@/features/offers/api/types";
import { formatManat } from "@/features/offers/lib/price";
import { PACKAGE_ID, TIER_ORDER } from "@/features/offers/lib/tiers";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

type InstallmentCalculatorProps = {
  title: string;
  description: string;
  termLabel: string;
  commissionLabel: string;
  /** Terms the bank offers, in months. All of them are commission-free. */
  months: readonly number[];
  /** The bank's colour, for the payments. */
  accent: string;
  packages: SubscriptionPackage[];
};

/** Splits a real plan price into equal monthly payments. */
const InstallmentCalculator = ({
  title,
  description,
  termLabel,
  commissionLabel,
  months,
  accent,
  packages,
}: InstallmentCalculatorProps) => {
  const { t: messages } = useI18n();
  const t = messages.paymentOptions.calculator;
  const { monthShort } = messages.home;
  const reduceMotion = useReducedMotion();
  const [term, setTerm] = useState(months[months.length - 1]);
  const tiers = TIER_ORDER.filter((tier) =>
    packages.some((item) => String(item.package_id) === PACKAGE_ID[tier] && item.is_active),
  );
  const [tier, setTier] = useState<MembershipTier>(tiers.includes("gold") ? "gold" : tiers[0]);

  const total = packages
    .find((item) => String(item.package_id) === PACKAGE_ID[tier])
    ?.options.find((option) => option.duration_months === term)?.price.effective;

  return (
    <div className="flex flex-col gap-8 rounded-3xl border border-border-muted bg-surface p-6 md:p-10">
      <div className="flex flex-col gap-2">
        <h3 className="text-2xl font-medium text-heading">{title}</h3>
        <p className="text-base leading-7 text-desc-2 dark:text-title">{description}</p>
      </div>

      <div className="flex flex-col gap-4">
        {tiers.length > 0 && (
          <PillGroup
            label={t.plan}
            value={tier}
            onChange={setTier}
            options={tiers.map((value) => ({
              value,
              highlight: TIER_SURFACE[value],
              label: (
                <span className={cn("flex items-center justify-center gap-2", value === tier && TIER_FACE[value].name)}>
                  <HugeiconsIcon
                    aria-hidden
                    icon={TIER_ICON[value].icon}
                    size={20}
                    strokeWidth={2}
                    // On a phone the four names only fit without icons.
                    className={cn("max-sm:hidden", value === tier && TIER_ICON[value].color)}
                  />
                  {MEMBERSHIP_LABELS[value]}
                </span>
              ),
            }))}
          />
        )}
        <PillGroup
          label={termLabel}
          value={term}
          onChange={setTerm}
          options={months.map((value) => ({ value, label: `${value} ${monthShort}` }))}
        />
      </div>

      <div className="flex flex-col gap-5">
        {total != null && (
          <p aria-live="polite" className="text-heading">
            <span className="text-5xl font-medium md:text-6xl">
              <RollingNumber value={total / term} /> ₼
            </span>
            <span className="text-lg"> / {monthShort}</span>
          </p>
        )}
        {/* One block for each payment: they squeeze together as the term grows. */}
        <div aria-hidden className="flex h-16 gap-1 sm:gap-1.5">
          {Array.from({ length: term }, (_, index) => (
            <motion.span
              key={index}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, scaleY: 0.4 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: index * 0.02 }}
              style={{ backgroundColor: accent, borderRadius: 10 }}
              className="flex-1"
            />
          ))}
        </div>
        <p className="text-base text-desc-2 dark:text-title">{t.payments.replace("{n}", String(term))}</p>
      </div>

      <dl className="flex flex-col border-t border-border-muted text-base">
        {[
          [commissionLabel, "0%"],
          ...(total != null ? [[t.total, `${formatManat(total)} ₼`]] : []),
        ].map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 border-b border-border-muted py-4">
            <dt className="text-desc-2 dark:text-title">{label}</dt>
            <dd className="text-lg font-medium text-heading">{value}</dd>
          </div>
        ))}
      </dl>
      {total != null && (
        <p className="-mt-3 text-sm text-desc-2 dark:text-title">{t.basis.replace("{n}", String(term))}</p>
      )}
    </div>
  );
};

export default InstallmentCalculator;
