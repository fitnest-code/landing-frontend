import { cn } from "@/lib/utils";
import type { MembershipTier } from "./MembershipBadge";
import StorePosterCard from "./StorePosterCard";

export type StoreSlide = {
  key: string;
  name: string;
  subtitle: string;
  discounts: { tier: MembershipTier; percent: number }[];
  image: string;
  href: string;
  external: boolean;
};

// One set of cards must be wider than the strip, or the loop would show a gap.
const MIN_CARDS = 12;
const SECONDS_PER_CARD = 6;

/** An endless row of store photos with the name; the discounts open on hover. */
const StoreSlider = ({ stores }: { stores: StoreSlide[] }) => {
  const set = Array.from({ length: Math.ceil(MIN_CARDS / (stores.length || 1)) }, () => stores).flat();
  const cards = [...set, ...set];

  return (
    <div className="mx-[calc(50%-50vw)] -my-4 overflow-hidden mask-[linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] py-4 motion-reduce:overflow-x-auto motion-reduce:mask-none">
      <ul
        className="flex w-max animate-marquee [animation-direction:reverse] hover:[animation-play-state:paused] has-[:focus-visible]:[animation-play-state:paused]"
        style={{ animationDuration: `${set.length * SECONDS_PER_CARD}s` }}
      >
        {cards.map((store, index) => {
          // Copies stay clickable, but keyboard and screen readers meet each store once.
          const isCopy = index >= stores.length;
          return (
            <li
              key={index}
              aria-hidden={isCopy || undefined}
              className={cn("w-72 shrink-0 pr-5 md:w-80", isCopy && "motion-reduce:hidden")}
            >
              <StorePosterCard {...store} tabIndex={isCopy ? -1 : undefined} />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default StoreSlider;
