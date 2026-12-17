"use client";

import Image from "next/image";
import Link from "next/link";
import { BarbellIcon, StorefrontIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { bubbles, pickPartners } from "./bubbles";
import { MAP_RATIO, type MapCity } from "./map-cities";

/** Seconds between two partners. */
const STEP = 0.07;

type CityBubblesProps = { city: MapCity; onEnter: () => void; onLeave: () => void };

/**
 * The partners of a city, or some of them, in a honeycomb around its place on the map, appearing in a spiral, gyms first, then stores with a cyan edge
 * and a shop badge. The last bubble leads to all gyms of the city. Only for the mouse: touch and keyboard get the list of CityMarker.
 */
const CityBubbles = ({ city, onEnter, onLeave }: CityBubblesProps) => {
  const { shown, more, gymCount, storeCount } = pickPartners(city.partners);
  const count = shown.length + (more > 0 ? 1 : 0);
  const { places, size, radius, x, y } = bubbles(count, city);
  const reduceMotion = useReducedMotion();

  /** The city comes first. Leaving goes backwards and twice as fast. */
  const motionOf = (order: number) => ({
    initial: reduceMotion ? (false as const) : { scale: 0.4, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { type: "spring" as const, duration: 0.35, bounce: 0.2, delay: order * STEP },
    exit: reduceMotion
      ? { opacity: 0, transition: { duration: 0 } }
      : { scale: 0.4, opacity: 0, transition: { duration: 0.2, ease: "easeIn" as const, delay: ((count - order) * STEP) / 2 } },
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
      {/* Blurs the map behind the logos. Comes softly once half of them are there, so it is never seen alone. */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeInOut", delay: (count * STEP) / 2 }}
        exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.25 } }}
        className="absolute -inset-[4%] rounded-full mask-[radial-gradient(closest-side,#000_75%,transparent)] backdrop-blur-xs"
      />

      <motion.div {...motionOf(0)} className="absolute -translate-1/2 p-px md:p-1" style={box({ x: 0, y: 0 })}>
        <div className="flex size-full flex-col items-center justify-center gap-0.5 rounded-full bg-cyan text-brand-navy">
          {/* A long name does not fit into the circle at the normal size. */}
          <span className={cn("max-w-full truncate leading-tight font-semibold", city.name.length > 6 ? "text-[10px] tracking-tight" : "text-xs")}>
            {city.name}
          </span>
          {[
            { Icon: BarbellIcon, count: gymCount },
            { Icon: StorefrontIcon, count: storeCount },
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

      {shown.map((partner, index) => (
        <motion.div key={partner.id} {...motionOf(index + 1)} className="absolute -translate-1/2 p-px hover:z-10 md:p-1" style={box(places[index])}>
          <Link href={partner.href} tabIndex={-1} className="group relative block size-full rounded-full">
            <Image
              src={partner.imageUrl}
              alt=""
              fill
              sizes="6rem"
              loading="eager"
              className={cn("rounded-full bg-white object-cover", partner.isStore ? "border-2 border-cyan" : "border border-white/25")}
            />
            {partner.isStore && (
              <span className="absolute -right-0.5 -bottom-0.5 grid size-[36%] place-items-center rounded-full bg-cyan text-brand-navy ring-2 ring-[#0a2a47]">
                <StorefrontIcon weight="fill" className="size-[62%]" />
              </span>
            )}
            <span className="pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-lg bg-white px-2.5 py-1 text-xs font-medium whitespace-nowrap text-brand-navy opacity-0 shadow-lg group-hover:opacity-100">
              {partner.name}
            </span>
          </Link>
        </motion.div>
      ))}

      {more > 0 && (
        <motion.div {...motionOf(count)} className="absolute -translate-1/2 p-px md:p-1" style={box(places[count - 1])}>
          <Link
            href={city.href}
            tabIndex={-1}
            className="grid size-full place-items-center rounded-full bg-white text-sm font-semibold text-brand-navy transition-colors hover:bg-cyan"
          >
            +{more}
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default CityBubbles;
