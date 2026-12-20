"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MEMBERSHIP_LABELS, TIER_SURFACE } from "@/features/home/components/MembershipBadge";
import type { MembershipTier } from "@/lib/api/landing";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import { MEMBERSHIPS } from "../lib/membership";

type MembershipTabsProps<T extends MembershipTier | ""> = {
  value: T;
  onChange: (value: T) => void;
  /** The plans to choose from; by default every plan and "All" first. */
  options?: readonly T[];
  className?: string;
};

const MembershipTabs = <T extends MembershipTier | "">({
  value,
  onChange,
  options = ["", ...MEMBERSHIPS] as unknown as readonly T[],
  className,
}: MembershipTabsProps<T>) => {
  const { t } = useI18n();
  const highlightId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label={t.centers.membership}
      // Phones (list page): a row of its own, under the view switch.
      className={cn("flex rounded-2xl bg-black/[0.04] p-1.5 dark:bg-white/5", className ?? "max-md:order-last max-md:w-full")}
    >
      {options.map((tier) => (
        <button
          key={tier}
          type="button"
          aria-pressed={tier === value}
          onClick={() => onChange(tier)}
          className={cn(
            "relative h-11 flex-1 cursor-pointer rounded-xl px-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-cyan max-[359px]:px-1 max-[359px]:text-xs sm:px-5 sm:text-base",
            tier !== value ? "text-heading hover:text-desc-2 dark:hover:text-cyan" : "text-brand",
          )}
        >
          {tier === value && (
            // One shared element, as in the pricing switch: it slides to the new plan.
            <motion.span
              aria-hidden
              layoutId={highlightId}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
              className={cn("absolute inset-0 rounded-xl shadow-md", tier ? TIER_SURFACE[tier as MembershipTier] : "bg-cyan")}
            />
          )}
          <span className="relative">{tier ? MEMBERSHIP_LABELS[tier as MembershipTier] : t.centers.allOption}</span>
        </button>
      ))}
    </div>
  );
};

export default MembershipTabs;
