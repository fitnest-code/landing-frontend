import type { Icon } from "@phosphor-icons/react";
import { CrownIcon, MedalIcon, ShieldStarIcon, TrophyIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

export type MembershipTier = "bronze" | "silver" | "gold" | "platinum";

/** Shared with the pricing cards, so a plan looks the same everywhere. */
export const TIER_SURFACE: Record<MembershipTier, string> = {
  bronze: "bg-[linear-gradient(135deg,#f6e0c8,#d8a673_55%,#e9c6a0)] text-brand",
  silver: "bg-[linear-gradient(135deg,#f3f5f9,#c1cadb_55%,#dfe5ee)] text-brand",
  gold: "bg-[linear-gradient(135deg,#fdf3d3,#f0cd78_55%,#f8e3ab)] text-brand",
  platinum: "bg-[linear-gradient(135deg,#e2e2e4,#9c9ca1_55%,#c8c8cc)] text-brand",
};

/** The plan's colours slide across the card, or a panel in a `group`, under the cursor. */
export const TIER_SURFACE_HOVER =
  "bg-[length:180%_180%] bg-left-top hover:bg-right-bottom group-hover:bg-right-bottom duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export const TIER_ICON: Record<MembershipTier, Icon> = {
  bronze: MedalIcon,
  silver: ShieldStarIcon,
  gold: TrophyIcon,
  platinum: CrownIcon,
};

export const MEMBERSHIP_LABELS: Record<MembershipTier, string> = {
  bronze: "Bronze",
  silver: "Silver",
  gold: "Gold",
  platinum: "Platinum",
};

export const MEMBERSHIP_DISCOUNTS: Record<MembershipTier, string> = {
  bronze: "5 %",
  silver: "5 %",
  gold: "10 %",
  platinum: "15 %",
};

type MembershipBadgeProps = {
  tier: MembershipTier;
  size?: "sm" | "lg";
  className?: string;
  showDiscount?: boolean;
  discountLabel?: string;
};

const MembershipBadge = ({
  tier,
  size = "sm",
  className,
  showDiscount = true,
  discountLabel,
}: MembershipBadgeProps) => {
  const label = showDiscount
    ? `${MEMBERSHIP_LABELS[tier]} ${discountLabel ?? MEMBERSHIP_DISCOUNTS[tier]}`
    : MEMBERSHIP_LABELS[tier];

  const TierIcon = TIER_ICON[tier];

  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center justify-center rounded-full font-medium",
        size === "lg"
          ? "h-10 gap-2 px-5 text-base"
          : "h-7 gap-1.5 pr-3 pl-2 text-sm",
        TIER_SURFACE[tier],
        className,
      )}
    >
      <TierIcon size={size === "lg" ? 20 : 16} weight="fill" aria-hidden />
      {label}
    </span>
  );
};

export default MembershipBadge;
