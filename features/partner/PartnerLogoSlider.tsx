"use client";

import { GymLogo } from "@/features/home/components/LogoRotator";
import type { LandingGymLogo } from "@/lib/api/landing-v2";
import { cn } from "@/lib/utils";

const SECONDS_PER_LOGO = 3;
/** Enough logos to fill the widest screen once. */
const MIN_LOGOS = 14;

const PartnerLogoSlider = ({ logos }: { logos: LandingGymLogo[] }) => {
  const set = Array.from({ length: Math.ceil(MIN_LOGOS / logos.length) }, () => logos).flat();

  return (
    <div className="overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] motion-reduce:overflow-x-auto">
      <ul
        className="flex w-max animate-marquee hover:[animation-play-state:paused]"
        style={{ animationDuration: `${set.length * SECONDS_PER_LOGO}s` }}
      >
        {/* The second half repeats the first, so the loop has no seam. */}
        {[...set, ...set].map((logo, index) => {
          const isCopy = index >= logos.length;
          return (
            <li key={index} aria-hidden={isCopy || undefined} className={cn("shrink-0 px-1 md:px-2", isCopy && "motion-reduce:hidden")}>
              <div className="group relative h-24 w-36 overflow-hidden rounded-2xl md:h-32 md:w-48">
                <GymLogo url={logo.logoUrl} name={logo.name} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PartnerLogoSlider;
