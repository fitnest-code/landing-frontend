"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { MEMBERSHIP_LABELS, TIER_FACE, TIER_ICON, TIER_SURFACE, type MembershipTier } from "@/features/home/components/MembershipBadge";
import { cn } from "@/lib/utils";

type DiscountStackProps = {
  plans: { tier: MembershipTier; percent: number }[];
  /** The plan picked above the list lies on top. */
  picked?: MembershipTier | "";
};

/** Each plan's discount as a pack of small cards in one row, so every store card keeps the same height. */
const DiscountStack = ({ plans, picked }: DiscountStackProps) => {
  const [hovered, setHovered] = useState<MembershipTier>();
  const active = Math.max(0, plans.findIndex(({ tier }) => tier === (hovered ?? picked)));

  return (
    <div className="@container w-full pt-1" onPointerLeave={(event) => event.pointerType === "mouse" && setHovered(undefined)}>
      <div className="flex">
        {plans.map(({ tier, percent }, index) => {
          const open = index === active;
          return (
            <button
              key={tier}
              type="button"
              aria-label={`${MEMBERSHIP_LABELS[tier]} ${percent}%`}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(tier)}
              onFocus={() => setHovered(tier)}
              onClick={() => setHovered(tier)}
              style={{ zIndex: plans.length - Math.abs(index - active) }}
              className={cn(
                "relative flex h-10 shrink-0 cursor-pointer items-center rounded-xl text-xs font-medium whitespace-nowrap shadow-[0_2px_8px_rgba(2,22,42,0.18)] transition-[padding] duration-300 not-first:-ml-3 focus-visible:outline-2 focus-visible:outline-cyan motion-reduce:transition-none @2xs:text-sm",
                // The padding on the covered side is what lies under the neighbour.
                open ? "px-2 @2xs:px-3" : index > active ? "pr-1.5 pl-4.5 @2xs:pr-2.5 @2xs:pl-5.5" : "pr-4.5 pl-1.5 @2xs:pr-5.5 @2xs:pl-2.5",
                TIER_SURFACE[tier],
                TIER_FACE[tier].name,
              )}
            >
              <HugeiconsIcon
                aria-hidden
                icon={TIER_ICON[tier].icon}
                size={16}
                strokeWidth={2}
                className={cn("shrink-0", TIER_ICON[tier].color, open && "@max-2xs:hidden")}
              />
              <span
                className={cn(
                  "overflow-hidden transition-[max-width,opacity,margin] duration-300 motion-reduce:transition-none",
                  open ? "max-w-20 opacity-100 @2xs:ml-1.5" : "max-w-0 opacity-0",
                )}
              >
                {MEMBERSHIP_LABELS[tier]}
              </span>
              <span className={cn("ml-1", !open && "@max-2xs:hidden")}>{percent}%</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DiscountStack;
