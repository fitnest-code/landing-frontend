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
      <ul>
        {cities.map((city) => (
          <li
            key={city.name}
            className={cn(
              "absolute transition-opacity duration-300 hover:z-10",
              city.offset
                ? "translate-x-[calc(-50%+var(--dx)/2)] translate-y-[calc(-50%+var(--dy)/2)] md:translate-x-[calc(-50%+var(--dx))] md:translate-y-[calc(-50%+var(--dy))]"
                : "-translate-1/2",
              coveringCity && covers(coveringCity, city) && "opacity-0",
              coveringCity && coveringCity !== city && covers(coveringCity, city) && "pointer-events-none",
            )}
            style={{
              left: `${city.x}%`,
              top: `${city.y}%`,
              // Around Baku: its own spot, half as far on phones, where the circles are half as big.
              ...(city.offset && ({ "--dx": `${city.offset.x}px`, "--dy": `${city.offset.y}px` } as React.CSSProperties)),
            }}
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
