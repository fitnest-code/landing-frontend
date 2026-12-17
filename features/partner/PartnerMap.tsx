"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import CityHoneycomb from "./CityHoneycomb";
import CityMarker from "./CityMarker";
import { covers } from "./honeycomb";
import { MAP_RATIO, type MapCity } from "./map-cities";

/** Cities with their partners. Pointing at a city opens it there; the cities under it are hidden meanwhile. */
const PartnerMap = ({ cities }: { cities: MapCity[] }) => {
  const [openCity, setOpenCity] = useState<MapCity | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const open = (city: MapCity) => {
    clearTimeout(closeTimer.current);
    setOpenCity(city);
  };
  // The short wait lets the mouse travel from the number to the honeycomb.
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
        className="opacity-45"
      />
      <ul>
        {cities.map((city) => (
          <li
            key={city.name}
            className={cn(
              "absolute -translate-1/2 transition-opacity duration-300 hover:z-10",
              openCity && covers(openCity, city) && "opacity-0",
              openCity && openCity !== city && covers(openCity, city) && "pointer-events-none",
            )}
            style={{ left: `${city.x}%`, top: `${city.y}%` }}
          >
            <CityMarker city={city} onEnter={() => open(city)} onLeave={close} />
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {openCity && <CityHoneycomb key={openCity.name} city={openCity} onEnter={() => open(openCity)} onLeave={close} />}
      </AnimatePresence>
    </div>
  );
};

export default PartnerMap;
