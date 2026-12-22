"use client";

import { useState, type PointerEvent } from "react";
import { MEMBERSHIP_LABELS, TIER_FACE, TIER_SURFACE, TierIcon, type MembershipTier } from "@/features/home/components/MembershipBadge";
import { cn } from "@/lib/utils";

/**
 * Every plan that gets into a gym, lowest first and named; pointing at another names that one, like the store cards.
 * No buttons, as the whole card is one link. The pick only changes on a real mouse move and holds until the pointer
 * leaves the row: chips sliding under a still cursor (or the gaps between them) cannot flip it back and forth.
 */
const GymTierChips = ({ tiers }: { tiers: MembershipTier[] }) => {
  const [pointed, setPointed] = useState<MembershipTier>();
  const open = pointed ?? tiers[0];

  const point = (tier: MembershipTier) => (event: PointerEvent) => {
    if (event.pointerType === "mouse" && (event.movementX || event.movementY)) setPointed(tier);
  };

  return (
    // Narrow cards keep icons only: no room for a name, and touch has no pointing.
    <ul className="@container mt-auto flex w-full gap-1.5 max-[359px]:gap-1 pt-2" onPointerLeave={() => setPointed(undefined)}>
      {tiers.map((tier) => (
        <li
          key={tier}
          title={MEMBERSHIP_LABELS[tier]}
          onPointerMove={point(tier)}
          className={cn("flex h-9 min-w-9 shrink-0 items-center justify-center rounded-lg px-0.5 text-sm font-medium", TIER_SURFACE[tier], TIER_FACE[tier].name)}
        >
          <TierIcon tier={tier} size={30} />
          <span
            className={cn(
              "max-w-0 overflow-hidden opacity-0 transition-[max-width,opacity] duration-300 motion-reduce:transition-none",
              tier === open && "@[15rem]:max-w-24 @[15rem]:opacity-100",
            )}
          >
            <span className="block pr-2.5 pl-1 whitespace-nowrap">{MEMBERSHIP_LABELS[tier]}</span>
          </span>
        </li>
      ))}
    </ul>
  );
};

export default GymTierChips;
