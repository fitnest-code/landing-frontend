"use client";

import { useState } from "react";
import { MEMBERSHIP_LABELS, TIER_FACE, TIER_SURFACE, TierIcon, type MembershipTier } from "@/features/home/components/MembershipBadge";
import { cn } from "@/lib/utils";

type DiscountStackProps = {
  plans: { tier: MembershipTier; percent: number }[];
  /** The plan picked above the list lies on top. */
  picked?: MembershipTier | "";
};

/** Each plan's discount as small cards in one row, apart from each other: the open one names the plan and percent, the rest show the tier icon. */
const DiscountStack = ({ plans, picked }: DiscountStackProps) => {
  const [hovered, setHovered] = useState<MembershipTier>();
  const active = Math.max(0, plans.findIndex(({ tier }) => tier === (hovered ?? picked)));

  return (
    <div className="@container w-full" onPointerLeave={(event) => event.pointerType === "mouse" && setHovered(undefined)}>
      <div className="flex gap-1 @2xs:gap-1.5">
        {plans.map(({ tier, percent }, index) => {
          const open = index === active;
          return (
            <button
              key={tier}
              type="button"
              aria-label={`${MEMBERSHIP_LABELS[tier]} ${percent}%`}
              onPointerMove={(event) => event.pointerType === "mouse" && (event.movementX || event.movementY) && setHovered(tier)}
              onFocus={() => setHovered(tier)}
              onClick={() => setHovered(tier)}
              className={cn(
                "relative flex h-11 shrink-0 cursor-pointer items-center rounded-xl text-xs font-medium whitespace-nowrap shadow-[0_2px_8px_rgba(2,22,42,0.18)] transition-[padding] duration-300 focus-visible:outline-2 focus-visible:outline-cyan motion-reduce:transition-none @2xs:text-sm",
                open ? "px-2 @2xs:px-3" : "px-1.5 max-[359px]:px-0.5 @2xs:px-2",
                TIER_SURFACE[tier],
                TIER_FACE[tier].name,
              )}
            >
              <TierIcon tier={tier} size={28} className={cn(open && "@max-2xs:hidden")} />
              <span
                className={cn(
                  // The narrowest phones have room for the percent only; the button keeps its full label.
                  "max-[379px]:hidden overflow-hidden transition-[max-width,opacity,margin] duration-300 motion-reduce:transition-none",
                  open ? "max-w-20 opacity-100 @2xs:ml-1.5" : "max-w-0 opacity-0",
                )}
              >
                {MEMBERSHIP_LABELS[tier]}
              </span>
              <span className={cn("ml-1 max-[379px]:ml-0", !open && "hidden")}>{percent}%</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DiscountStack;
