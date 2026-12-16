"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { MapCity } from "./map-cities";

/** The number of partners in a city. Pointing at it, or tapping it, shows them all. */
const CityMarker = ({ city }: { city: MapCity }) => {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // The short wait lets the mouse travel from the number to the list.
  const hover = {
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      clearTimeout(closeTimer.current);
      setOpen(true);
    },
    onPointerLeave: (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      closeTimer.current = setTimeout(() => setOpen(false), 150);
    },
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        {...hover}
        // The mouse has already opened the list, so a click must not close it.
        onClick={(event) => (event.nativeEvent as globalThis.PointerEvent).pointerType === "mouse" && event.preventDefault()}
        aria-label={`${city.name}: ${city.partners.length}`}
        className="relative grid size-5 cursor-pointer place-items-center rounded-full bg-cyan text-[9px] font-bold text-brand-navy shadow-lg ring-1 shadow-black/40 ring-white transition-transform duration-200 outline-none hover:scale-110 focus-visible:ring-4 data-[state=open]:scale-110 md:size-11 md:text-base md:ring-2"
      >
        {city.partners.length}
        <span
          className={cn(
            "pointer-events-none absolute left-1/2 -translate-x-1/2 text-xs font-semibold whitespace-nowrap text-white md:text-base",
            city.nameAbove ? "bottom-full mb-1 md:mb-1.5" : "top-full mt-1 md:mt-1.5",
          )}
        >
          {city.name}
        </span>
      </PopoverTrigger>
      <PopoverContent
        {...hover}
        sideOffset={10}
        collisionPadding={16}
        // Opening by mouse must not move the keyboard's place on the page.
        onOpenAutoFocus={(event) => event.preventDefault()}
        className="w-80 max-w-[calc(100vw-2rem)] rounded-2xl border-border-muted bg-surface p-0 text-ink shadow-xl"
      >
        <p className="flex items-baseline justify-between px-4 pt-4 pb-2 text-lg font-semibold">
          {city.name}
          <span className="text-turquoise">{city.partners.length}</span>
        </p>
        <ul className="grid max-h-[min(21rem,50vh)] grid-cols-3 gap-1 overflow-y-auto overscroll-contain px-2 pb-3">
          {city.partners.map((partner) => (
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
                {partner.isStore && <span className="text-[11px] leading-3 font-semibold text-turquoise">FitStore</span>}
              </Link>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export default CityMarker;
