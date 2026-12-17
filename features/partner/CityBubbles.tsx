"use client";

import Image from "next/image";
import Link from "next/link";
import { BarbellIcon, StorefrontIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { bubbles } from "./bubbles";
import { MAP_RATIO, type MapCity } from "./map-cities";

/** Seconds between two partners, and the longest a big city may take until its last one. */
const STEP = 0.05;
const LONGEST = 1;

type CityBubblesProps = { city: MapCity; onEnter: () => void; onLeave: () => void };

/**
 * The partners of a city in rings around its place on the map, gyms inside and stores outside. Stores
 * have a cyan edge and a shop badge. Only for the mouse: touch and keyboard get the list of CityMarker.
 */
const CityBubbles = ({ city, onEnter, onLeave }: CityBubblesProps) => {
  const stores = city.partners.filter((partner) => partner.isStore);
  const partners = [...city.partners.filter((partner) => !partner.isStore), ...stores];
  const { places, size, radius, x, y } = bubbles(partners.length, city);
  const reduceMotion = useReducedMotion();
  const step = Math.min(STEP, LONGEST / partners.length);

  /** The city comes first. Leaving goes backwards and twice as fast. */
  const motionOf = (order: number) => ({
    initial: reduceMotion ? (false as const) : { scale: 0.4, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { type: "spring" as const, duration: 0.35, bounce: 0.2, delay: order * step },
    exit: reduceMotion
      ? { opacity: 0, transition: { duration: 0 } }
      : { scale: 0.4, opacity: 0, transition: { duration: 0.2, ease: "easeIn" as const, delay: ((partners.length - order) * step) / 2 } },
  });
  /** A place or size in percent of the map as one in percent of this circle. */
  const share = (value: number) => `${(value / (2 * radius)) * 100}%`;
  const box = (place: { x: number; y: number }) => ({
    left: share(radius + place.x),
    top: share(radius + place.y),
    width: share(size),
    height: share(size),
  });

  return (
    <div
      aria-hidden
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      className="absolute z-20 aspect-square rounded-full"
      style={{ left: `${x - radius}%`, top: `${(y - radius) * MAP_RATIO}%`, width: `${2 * radius}%` }}
    >
      {/* Hides the dots of the map behind the logos. Comes softly once half of them are there, so it is never seen alone. */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeInOut", delay: (partners.length * step) / 2 }}
        exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.25 } }}
        className="absolute -inset-[4%] rounded-full bg-[radial-gradient(closest-side,#c6edf1_80%,transparent)] dark:bg-[radial-gradient(closest-side,#0a2a47_80%,transparent)]"
      />

      <motion.div {...motionOf(0)} className="absolute -translate-1/2 p-px md:p-1" style={box({ x: 0, y: 0 })}>
        <div className="flex size-full flex-col items-center justify-center gap-0.5 rounded-full bg-cyan text-brand-navy">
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
      </motion.div>

      {partners.map((partner, index) => (
        <motion.div key={partner.id} {...motionOf(index + 1)} className="absolute -translate-1/2 p-px hover:z-10 md:p-1" style={box(places[index])}>
          <Link href={partner.href} tabIndex={-1} className="group relative block size-full rounded-full">
            <Image
              src={partner.imageUrl}
              alt=""
              fill
              sizes="6rem"
              loading="eager"
              className={cn("rounded-full bg-white object-cover", partner.isStore ? "border-2 border-cyan" : "border border-ink/10 dark:border-white/25")}
            />
            {partner.isStore && (
              <span className="absolute -right-0.5 -bottom-0.5 grid size-[36%] place-items-center rounded-full bg-cyan text-brand-navy ring-2 ring-white dark:ring-[#0a2a47]">
                <StorefrontIcon weight="fill" className="size-[62%]" />
              </span>
            )}
            <span className="pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-lg bg-white px-2.5 py-1 text-xs font-medium whitespace-nowrap text-brand-navy opacity-0 shadow-lg group-hover:opacity-100">
              {partner.name}
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
};

export default CityBubbles;
