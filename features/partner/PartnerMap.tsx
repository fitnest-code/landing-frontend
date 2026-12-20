"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import CityBubbles from "./CityBubbles";
import CityMarker from "./CityMarker";
import { covers } from "./bubbles";
import { MAP_RATIO, type MapCity } from "./map-cities";

/** Cities with their partners. Pointing at a city opens it there; the cities under it are hidden meanwhile. */
const PartnerMap = ({ cities }: { cities: MapCity[] }) => {
  const [openCity, setOpenCity] = useState<MapCity | null>(null);
  /** Still there while its circle closes, so the hidden cities do not show between the leaving logos. */
  const [coveringCity, setCoveringCity] = useState<MapCity | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const open = (city: MapCity) => {
    clearTimeout(closeTimer.current);
    setOpenCity(city);
    setCoveringCity(city);
  };
  // The short wait lets the mouse travel from the number to the circle.
  const close = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenCity(null), 200);
  };

  return (
    <div className="relative w-full" style={{ aspectRatio: MAP_RATIO }}>
      <Image
        src="/images/partner/azerbaijan-dots.svg"
        alt=""
        fill
        unoptimized
        preload
        fetchPriority="high"
        className="opacity-45"
      />
      {/* Absheron: a pin where each place is, a line to its number in the column. */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {cities.map((city) =>
          city.pin ? (
            <line
              key={city.name}
              x1={city.pin.x}
              y1={city.pin.y}
              x2={city.x}
              y2={city.y}
              vectorEffect="non-scaling-stroke"
              className={cn(
                "stroke-cyan/60 transition-opacity duration-300 [stroke-width:1.25]",
                coveringCity && covers(coveringCity, city) && "opacity-0",
              )}
            />
          ) : null,
        )}
      </svg>
      {cities.map((city) =>
        city.pin ? (
          <span
            key={city.name}
            aria-hidden
            className={cn(
              "absolute size-1.5 -translate-1/2 rounded-full bg-cyan ring-2 ring-cyan/30 transition-opacity duration-300 md:size-2.5 md:ring-4",
              coveringCity && covers(coveringCity, city) && "opacity-0",
            )}
            style={{ left: `${city.pin.x}%`, top: `${city.pin.y}%` }}
          />
        ) : null,
      )}
      <ul>
        {cities.map((city) => (
          <li
            key={city.name}
            className={cn(
              "absolute -translate-1/2 transition-opacity duration-300 hover:z-10",
              coveringCity && covers(coveringCity, city) && "opacity-0",
              coveringCity && coveringCity !== city && covers(coveringCity, city) && "pointer-events-none",
            )}
            style={{ left: `${city.x}%`, top: `${city.y}%` }}
          >
            <CityMarker city={city} onEnter={() => open(city)} onLeave={close} />
          </li>
        ))}
      </ul>
      <AnimatePresence onExitComplete={() => setCoveringCity(openCity)}>
        {openCity && <CityBubbles key={openCity.name} city={openCity} onEnter={() => open(openCity)} onLeave={close} />}
      </AnimatePresence>
    </div>
  );
};

export default PartnerMap;
