"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { pickPartners } from "./bubbles";
import type { MapCity } from "./map-cities";

const NAME_SIDE: Record<MapCity["nameSide"], string> = {
  below: "top-full left-1/2 mt-1 -translate-x-1/2 md:mt-1.5",
  above: "bottom-full left-1/2 mb-1 -translate-x-1/2 md:mb-1.5",
  left: "top-1/2 right-full mr-1 -translate-y-1/2 md:mr-2",
  right: "top-1/2 left-full ml-1 -translate-y-1/2 md:ml-2",
};

/** Four full rows of the list. */
const LIST_PLACES = 12;

type CityMarkerProps = {
  city: MapCity;
  /** The mouse rests on it and its partners open after `holdMs`: a ring fills meanwhile. */
  holding: boolean;
  holdMs: number;
  onEnter: (marker: Element, now?: boolean) => void;
  onLeave: () => void;
};

/** The number of partners in a city. The mouse opens the circle of PartnerMap; a tap or Enter shows this list. */
const CityMarker = ({ city, holding, holdMs, onEnter, onLeave }: CityMarkerProps) => {
  const { shown, more } = pickPartners(city.partners, LIST_PLACES);

  return (
    <Popover>
      <PopoverTrigger
        onPointerEnter={(event) => event.pointerType === "mouse" && onEnter(event.currentTarget)}
        onPointerLeave={(event) => event.pointerType === "mouse" && onLeave()}
        // A mouse click opens the circle at once, without waiting; the list is for touch and keyboard.
        onClick={(event) => {
          if ((event.nativeEvent as globalThis.PointerEvent).pointerType !== "mouse") return;
          event.preventDefault();
          onEnter(event.currentTarget, true);
        }}
        aria-label={`${city.name}: ${city.partners.length}`}
        className={cn(
          "relative grid cursor-pointer place-items-center rounded-full bg-cyan font-bold text-brand-navy shadow-lg ring-1 shadow-black/40 ring-white transition-transform duration-200 outline-none focus-visible:ring-4 md:ring-2",
          // No growing on hover: the ring shows the mouse is on it.
          city.tier === "sm"
            ? "size-2.5 text-[5px] md:size-6 md:text-[11px] md:ring-1"
            : city.tier === "md"
              ? "size-3.5 text-[7px] md:size-8 md:text-xs"
              : "size-5 text-[9px] md:size-11 md:text-base",
        )}
      >
        {city.partners.length}
        {holding && (
          <svg aria-hidden viewBox="0 0 40 40" className="pointer-events-none absolute -inset-1.5 size-[calc(100%+0.75rem)] -rotate-90">
            <motion.circle
              cx="20"
              cy="20"
              r="18"
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="stroke-cyan"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: holdMs / 1000, ease: "linear" }}
            />
          </svg>
        )}
        <span
          className={cn(
            "pointer-events-none absolute text-xs font-semibold whitespace-nowrap text-white md:text-base",
            // The smallest are too close together for names on phones; tapping shows it.
            city.tier === "sm" && "hidden md:block md:text-xs",
            city.tier === "md" && "text-[10px] md:text-sm",
            NAME_SIDE[city.nameSide],
          )}
        >
          {city.name}
        </span>
      </PopoverTrigger>
      <PopoverContent
        sideOffset={10}
        collisionPadding={16}
        className="w-80 max-w-[calc(100vw-2rem)] rounded-2xl border-border-muted bg-surface p-0 text-ink shadow-xl"
      >
        <p className="flex items-baseline justify-between px-4 pt-4 pb-2 text-lg font-semibold">
          {city.name}
          <span className="text-teal-ink">{city.partners.length}</span>
        </p>
        <ul className="grid max-h-[min(30rem,60vh)] grid-cols-3 gap-1 overflow-y-auto overscroll-contain px-2 pb-3">
          {shown.map((partner) => (
            <li key={partner.id}>
              <Link
                href={partner.href}
                className="flex flex-col items-center gap-1.5 rounded-xl p-2 text-center outline-none hover:bg-ink/5 focus-visible:bg-ink/5"
              >
                <Image
                  src={partner.imageUrl}
                  alt=""
                  width={96}
                  height={96}
                  className="size-14 rounded-full border border-border-muted bg-white object-cover"
                />
                <span className="line-clamp-2 text-xs leading-4">{partner.name}</span>
                {partner.isStore && <span className="text-[11px] leading-3 font-semibold text-teal-ink">FitStore</span>}
              </Link>
            </li>
          ))}
          {more > 0 && (
            <li>
              <Link
                href={city.href}
                aria-label={`${city.name}: +${more}`}
                className="flex justify-center rounded-xl p-2 outline-none hover:bg-ink/5 focus-visible:bg-ink/5"
              >
                <span className="grid size-14 place-items-center rounded-full bg-cyan text-sm font-semibold text-brand-navy">+{more}</span>
              </Link>
            </li>
          )}
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export default CityMarker;
