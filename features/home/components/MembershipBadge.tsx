import { ChampionIcon, Crown03Icon, Medal06Icon, StarCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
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

/** Each plan's icon, in a rich tone of its metal. */
export const TIER_ICON: Record<MembershipTier, { icon: IconSvgElement; color: string }> = {
  bronze: { icon: Medal06Icon, color: "text-[#94481a]" },
  silver: { icon: StarCircleIcon, color: "text-[#4f6590]" },
  gold: { icon: ChampionIcon, color: "text-[#966200]" },
  platinum: { icon: Crown03Icon, color: "text-[#47474f]" },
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

const FIGURE = "absolute inset-0 [mask:url(/icons/home/figure.svg)_center/contain_no-repeat]";

/** Each metal's deep shade for the name, and the tone the figure is pressed in. */
const TIER_FACE: Record<MembershipTier, { name: string; figure: string }> = {
  bronze: { name: "text-[#5f3110]", figure: "bg-[linear-gradient(160deg,#e3b98c,#cf9a64)]" },
  silver: { name: "text-[#35425a]", figure: "bg-[linear-gradient(160deg,#d5dce8,#b3bfd3)]" },
  gold: { name: "text-[#634400]", figure: "bg-[linear-gradient(160deg,#f5d98f,#e5bb5c)]" },
  platinum: { name: "text-[#26262b]", figure: "bg-[linear-gradient(160deg,#bcbcc1,#8e8e94)]" },
};

/** Brushed metal, the FitNest figure pressed into it and the plan's name. Fills a positioned card with a TIER_SURFACE. */
export const MetalFace = ({ tier, as: Name = "span" }: { tier: MembershipTier; as?: "span" | "h3" }) => (
  <>
    <span aria-hidden className="absolute inset-0 bg-[url(/images/home/brushed-metal.svg)] bg-cover opacity-45 mix-blend-soft-light" />
    {/* The same figure three times: a lit lower edge, a shaded upper edge, and the face between them. */}
    <span aria-hidden className="absolute top-1/2 -right-[10%] aspect-square max-h-[104%] w-[66%] -translate-y-1/2">
      <span className={cn(FIGURE, "translate-x-px translate-y-[1.5px] bg-white/80")} />
      <span className={cn(FIGURE, "-translate-x-px -translate-y-px bg-black/25")} />
      <span className={cn(FIGURE, TIER_FACE[tier].figure)} />
    </span>
    <Name className={cn("absolute bottom-5 left-6 text-[1.75rem] leading-none font-medium tracking-tight", TIER_FACE[tier].name)}>
      {MEMBERSHIP_LABELS[tier]}
    </Name>
  </>
);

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

  const { icon, color } = TIER_ICON[tier];

  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center justify-center rounded-full font-medium",
        size === "lg"
          ? "h-10 gap-2 px-5 text-base"
          : "h-7 gap-1.5 pr-3 pl-2 text-sm",
        TIER_SURFACE[tier],
        TIER_FACE[tier].name,
        className,
      )}
    >
      <HugeiconsIcon aria-hidden icon={icon} size={size === "lg" ? 20 : 16} strokeWidth={2} className={color} />
      {label}
    </span>
  );
};

export default MembershipBadge;
