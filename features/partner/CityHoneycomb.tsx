"use client";

import Image from "next/image";
import Link from "next/link";
import { BarbellIcon, StorefrontIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { honeycomb } from "./honeycomb";
import { MAP_RATIO, type MapCity } from "./map-cities";

const HEXAGON = "[clip-path:url(#soft-hexagon)]";
/** A hexagon with round corners, in shares of the box it cuts. */
const SOFT_HEXAGON =
  "M.35 .075Q.5 0 .65 .075L.85 .175Q1 .25 1 .4L1 .6Q1 .75 .85 .825L.65 .925Q.5 1 .35 .925L.15 .825Q0 .75 0 .6L0 .4Q0 .25 .15 .175Z";

/** Seconds between two partners, and the longest a big city may take until its last one. */
const STEP = 0.05;
const LONGEST = 1;

type CityHoneycombProps = { city: MapCity; onEnter: () => void; onLeave: () => void };

/**
 * The partners of a city around its place on the map. Stores have a cyan edge and a shop sign.
 * Only for the mouse: touch and keyboard get the list of CityMarker.
 */
const CityHoneycomb = ({ city, onEnter, onLeave }: CityHoneycombProps) => {
  const stores = city.partners.filter((partner) => partner.isStore);
  const partners = [...city.partners.filter((partner) => !partner.isStore), ...stores];
  const { cells, cellWidth, cellHeight, radius, x, y } = honeycomb(partners.length + 1, city);
  const step = Math.min(STEP, LONGEST / partners.length);
  const reduceMotion = useReducedMotion();
  /** A size in percent of the map as one in percent of this circle. */
  const share = (size: number) => (size / (2 * radius)) * 100;

  return (
    <motion.div
      aria-hidden
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      className="absolute z-20 aspect-square rounded-full"
      style={{
        left: `${x - radius}%`,
        top: `${(y - radius) * MAP_RATIO}%`,
        width: `${2 * radius}%`,
      }}
    >
      <svg width="0" height="0" className="absolute">
        <clipPath id="soft-hexagon" clipPathUnits="objectBoundingBox">
          <path d={SOFT_HEXAGON} />
        </clipPath>
      </svg>
      {cells.map((cell, index) => {
        const partner = partners[index - 1];
        return (
          <motion.div
            key={partner?.id ?? "city"}
            initial={reduceMotion ? false : { scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.2, delay: index * step }}
            className="absolute -translate-1/2 p-px hover:z-10 md:p-0.5"
            style={{
              left: `${50 + share(cell.x)}%`,
              top: `${50 + share(cell.y)}%`,
              width: `${share(cellWidth)}%`,
              height: `${share(cellHeight)}%`,
            }}
          >
            {partner ? (
              <Link href={partner.href} tabIndex={-1} className="group relative block size-full">
                <span className={cn("absolute inset-0", HEXAGON, partner.isStore ? "bg-cyan" : "bg-white/25")}>
                  <span className={cn("absolute bg-white", HEXAGON, partner.isStore ? "inset-[3px]" : "inset-px")}>
                    <Image src={partner.imageUrl} alt="" fill sizes="6rem" loading="eager" className="object-cover" />
                  </span>
                  {partner.isStore && (
                    <span className="absolute bottom-0 left-1/2 grid h-[32%] w-1/2 -translate-x-1/2 place-items-center rounded-t-md bg-cyan text-brand-navy">
                      <StorefrontIcon weight="fill" className="size-[65%]" />
                    </span>
                  )}
                </span>
                <span className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 rounded-lg bg-white px-2.5 py-1 text-xs font-medium whitespace-nowrap text-brand-navy opacity-0 shadow-lg group-hover:opacity-100">
                  {partner.name}
                </span>
              </Link>
            ) : (
              <div className={cn("flex size-full flex-col items-center justify-center gap-0.5 bg-cyan text-brand-navy", HEXAGON)}>
                <span className="max-w-full truncate text-xs leading-tight font-semibold">{city.name}</span>
                {[
                  { Icon: BarbellIcon, count: partners.length - stores.length },
                  { Icon: StorefrontIcon, count: stores.length },
                ].map(
                  ({ Icon, count }, kind) =>
                    count > 0 && (
                      <span key={kind} className="flex items-center gap-1 text-[11px] leading-none font-semibold">
                        <Icon weight="bold" size={12} />
                        {count}
                      </span>
                    ),
                )}
              </div>
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default CityHoneycomb;
