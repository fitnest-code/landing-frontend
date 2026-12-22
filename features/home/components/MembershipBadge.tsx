import { cn } from "@/lib/utils";

export type MembershipTier = "bronze" | "silver" | "gold" | "platinum";

/** Shared with the pricing cards, so a plan looks the same everywhere. */
export const TIER_SURFACE: Record<MembershipTier, string> = {
  bronze: "bg-[linear-gradient(135deg,#f6e0c8,#d8a673_55%,#e9c6a0)] text-brand",
  silver: "bg-[linear-gradient(135deg,#f3f5f9,#c1cadb_55%,#dfe5ee)] text-brand",
  gold: "bg-[linear-gradient(135deg,#fdf3d3,#f0cd78_55%,#f8e3ab)] text-brand",
  platinum: "bg-[linear-gradient(135deg,#e2e2e4,#9c9ca1_55%,#c8c8cc)] text-brand",
};

export const MEMBERSHIP_LABELS: Record<MembershipTier, string> = {
  bronze: "Bronze",
  silver: "Silver",
  gold: "Gold",
  platinum: "Platinum",
};


/** Each metal's deep shade for the name, the tone the emblem is pressed in, and the emblem: Qobustan, Zorxana, Qız Qalası, Qarabağ atı. */
export const TIER_FACE: Record<MembershipTier, { name: string; figure: string; emblem: string; icon: string }> = {
  bronze: { name: "text-[#5f3110]", figure: "bg-[linear-gradient(160deg,#d9a774,#b97f48)]", emblem: "[mask:url(/images/home/emblems/bronze-card.webp)_center/contain_no-repeat]", icon: "[mask:url(/images/home/emblems/bronze-mark.webp)_center/contain_no-repeat]" },
  silver: { name: "text-[#35425a]", figure: "bg-[linear-gradient(160deg,#a3aec5,#7885a2)]", emblem: "[mask:url(/images/home/emblems/silver-card.webp)_center/contain_no-repeat]", icon: "[mask:url(/images/home/emblems/silver-mark.webp)_center/contain_no-repeat]" },
  gold: { name: "text-[#634400]", figure: "bg-[linear-gradient(160deg,#e9c66e,#c99a32)]", emblem: "[mask:url(/images/home/emblems/gold-card.webp)_center/contain_no-repeat]", icon: "[mask:url(/images/home/emblems/gold-mark.webp)_center/contain_no-repeat]" },
  platinum: { name: "text-[#26262b]", figure: "bg-[linear-gradient(160deg,#a9a9af,#7a7a81)]", emblem: "[mask:url(/images/home/emblems/platinum-card.webp)_center/contain_no-repeat]", icon: "[mask:url(/images/home/emblems/platinum-mark.webp)_center/contain_no-repeat]" },
};

/** Brushed metal, the plan's emblem pressed into it and the plan's name. Fills a positioned card with a TIER_SURFACE. */
export const MetalFace = ({ tier, as: Name = "span" }: { tier: MembershipTier; as?: "span" | "h3" }) => (
  <>
    <span aria-hidden className="absolute inset-0 bg-[url(/images/home/brushed-metal.svg)] bg-cover opacity-45 mix-blend-soft-light" />
    {/* The same emblem three times: a lit lower edge, a shaded upper edge, and the face between them. */}
    <span aria-hidden className="absolute top-1/2 right-[5%] aspect-square h-[82%] -translate-y-1/2">
      <span className={cn("absolute inset-0 translate-x-px translate-y-[1.5px] bg-white/80", TIER_FACE[tier].emblem)} />
      <span className={cn("absolute inset-0 -translate-x-px -translate-y-px bg-black/25", TIER_FACE[tier].emblem)} />
      <span className={cn("absolute inset-0", TIER_FACE[tier].emblem, TIER_FACE[tier].figure)} />
    </span>
    <Name className={cn("absolute bottom-5 left-6 text-[1.75rem] @max-[8.5rem]:bottom-3 @max-[8.5rem]:left-3 @max-[8.5rem]:text-xl leading-none font-medium tracking-tight", TIER_FACE[tier].name)}>
      {MEMBERSHIP_LABELS[tier]}
    </Name>
  </>
);

/** The plan's emblem as a small one-colour icon, in the colour of the text beside it. */
export const TierIcon = ({ tier, size, className }: { tier: MembershipTier; size: number; className?: string }) => (
  <span aria-hidden style={{ width: size, height: size }} className={cn("inline-block shrink-0 bg-current", TIER_FACE[tier].icon, className)} />
);

type MembershipBadgeProps = {
  tier: MembershipTier;
  size?: "sm" | "lg";
  className?: string;
};

const MembershipBadge = ({
  tier,
  size = "sm",
  className,
}: MembershipBadgeProps) => {

  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center justify-center rounded-lg font-medium whitespace-nowrap",
        size === "lg"
          ? "h-11 gap-2 pr-5 pl-3 text-base"
          : "h-9 gap-1.5 pr-3 pl-1.5 text-sm",
        TIER_SURFACE[tier],
        TIER_FACE[tier].name,
        className,
      )}
    >
      <TierIcon tier={tier} size={size === "lg" ? 34 : 30} />
      {MEMBERSHIP_LABELS[tier]}
    </span>
  );
};

export default MembershipBadge;
