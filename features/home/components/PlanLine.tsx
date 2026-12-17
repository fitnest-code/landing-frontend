import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { MEMBERSHIP_LABELS, TIER_ICON, type MembershipTier } from "./MembershipBadge";

/** A light tone of each metal, readable on the dark shade over a photo. */
const TIER_TONE: Record<MembershipTier, string> = {
  bronze: "text-[#f2c49c]",
  silver: "text-[#d3def2]",
  gold: "text-[#f6d67c]",
  platinum: "text-[#d6d6db]",
};

type PlanLineProps = {
  plans: { tier: MembershipTier; percent?: number }[];
  /** Says what the icons are when no percentages stand beside them. */
  label?: string;
};

/** A soft shade that keeps the name readable; on hover a deeper, blurred one rises over it. For a `group` card. */
export const CardShade = () => (
  <>
    <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/80 via-black/45 to-transparent" />
    {/* shortcut: no blur on touch, where every card keeps its shade and dozens of moving blurs would be slow.
        It reaches past the card: cut exactly at the edge, the blur leaves a line of sharp photo there. */}
    <span
      aria-hidden
      className="absolute -inset-x-4 -bottom-4 h-[65%] bg-linear-to-t from-black/85 via-black/60 to-transparent mask-t-from-55% transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none [@media(hover:hover)]:backdrop-blur-md [@media(hover:hover)]:not-group-hover:not-group-focus-visible:translate-y-1/4 [@media(hover:hover)]:not-group-hover:not-group-focus-visible:opacity-0"
    />
  </>
);

/** Each plan's icon with its discount. With a mouse it opens on hover and lifts the name above it; touch always shows it. */
const PlanLine = ({ plans, label }: PlanLineProps) => (
  <div className="grid grid-rows-[1fr] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none [@media(hover:hover)]:not-group-hover:not-group-focus-visible:grid-rows-[0fr] [@media(hover:hover)]:not-group-hover:not-group-focus-visible:opacity-0">
    <div className="overflow-hidden">
      <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-3 text-sm leading-5 font-medium text-white">
        {label && <span className="@max-3xs:hidden">{label}</span>}
        <ul className="flex flex-wrap gap-x-3 gap-y-1 md:gap-x-4">
          {plans.map(({ tier, percent }) => (
            <li key={tier} className="group/plan relative flex items-center gap-1">
              <HugeiconsIcon aria-hidden icon={TIER_ICON[tier].icon} size={label ? 20 : 18} className={cn("shrink-0", TIER_TONE[tier])} />
              {/* Opens towards the middle of the card, whose edge would cut it. */}
              <span
                className={cn(
                  "pointer-events-none absolute bottom-full mb-0.5 rounded-md bg-white px-2 py-0.5 text-xs leading-4 whitespace-nowrap text-brand-navy opacity-0 transition-opacity duration-150 group-hover/plan:opacity-100",
                  label ? "right-0" : "left-0",
                )}
              >
                {MEMBERSHIP_LABELS[tier]}
              </span>
              {percent !== undefined && `${percent}%`}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

export default PlanLine;
