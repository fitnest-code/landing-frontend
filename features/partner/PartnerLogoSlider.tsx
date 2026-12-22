"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { GymLogo } from "@/features/home/components/LogoRotator";
import { cn } from "@/lib/utils";

const SECONDS_PER_LOGO = 3;
/** Enough logos to fill the widest screen once. */
const MIN_LOGOS = 14;

/** There are about two hundred logos: each one loads when it first comes into view. */
const Tile = ({ name, logoUrl }: { name: string; logoUrl: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "300px" });

  return (
    <div ref={ref} className="group relative h-24 w-36 overflow-hidden rounded-2xl md:h-32 md:w-48">
      {seen && <GymLogo url={logoUrl} name={name} />}
    </div>
  );
};

const PartnerLogoSlider = ({ logos }: { logos: { name: string; logoUrl: string }[] }) => {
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
              <Tile {...logo} />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PartnerLogoSlider;
