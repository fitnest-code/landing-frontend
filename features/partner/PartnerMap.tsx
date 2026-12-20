"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import CityBubbles from "./CityBubbles";
import CityMarker from "./CityMarker";
import { covers } from "./bubbles";
import { MAP_RATIO, type MapCity } from "./map-cities";

/** A circle opens only after the mouse rests on it this long, so passing over the map opens nothing. */
const HOLD_MS = 1200;

/**
 * Cities with their partners. Resting on a city for HOLD_MS (or a click) opens it there, with a ring filling
 * meanwhile. The cities under the open one are hidden.
 */
const PartnerMap = ({ cities }: { cities: MapCity[] }) => {
  const [openCity, setOpenCity] = useState<MapCity | null>(null);
  /** Still there while its circle closes, so the hidden cities do not show between the leaving logos. */
  const [coveringCity, setCoveringCity] = useState<MapCity | null>(null);
  const [holding, setHolding] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const holdTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(
    () => () => {
      clearTimeout(closeTimer.current);
      clearTimeout(holdTimer.current);
    },
    [],
  );

  /** Opens where the circle is drawn, which may be a little off the city's real spot. */
  const open = (city: MapCity, marker?: Element) => {
    clearTimeout(closeTimer.current);
    clearTimeout(holdTimer.current);
    setHolding(null);
    const map = mapRef.current?.getBoundingClientRect();
    const dot = marker?.getBoundingClientRect();
    const shown =
      map && dot
        ? {
            ...city,
            x: ((dot.left + dot.width / 2 - map.left) / map.width) * 100,
            y: ((dot.top + dot.height / 2 - map.top) / map.height) * 100,
          }
        : city;
    setOpenCity(shown);
    setCoveringCity(shown);
  };
  const enter = (city: MapCity, marker: Element, now = false) => {
    if (now || openCity?.name === city.name) return open(city, marker);
    clearTimeout(closeTimer.current);
    clearTimeout(holdTimer.current);
    setHolding(city.name);
    holdTimer.current = setTimeout(() => open(city, marker), HOLD_MS);
  };
  const leave = () => {
    clearTimeout(holdTimer.current);
    setHolding(null);
    close();
  };
  // The short wait lets the mouse travel from the number to the circle.
  const close = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenCity(null), 200);
  };

  return (
    <div ref={mapRef} className="relative w-full" style={{ aspectRatio: MAP_RATIO }}>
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
              "translate-x-[calc(-50%+var(--px))] translate-y-[calc(-50%+var(--py))]",
              "md:translate-x-[calc(-50%+var(--tx))] md:translate-y-[calc(-50%+var(--ty))]",
              "xl:translate-x-[calc(-50%+var(--dx))] xl:translate-y-[calc(-50%+var(--dy))]",
              coveringCity && covers(coveringCity, city) && "opacity-0",
              coveringCity && coveringCity.name !== city.name && covers(coveringCity, city) && "pointer-events-none",
            )}
            style={
              {
                left: `${city.x}%`,
                top: `${city.y}%`,
                // Moved off its real spot just enough to cover no other circle, worked out per screen width.
                "--px": `${city.nudge.phone.x}px`,
                "--py": `${city.nudge.phone.y}px`,
                "--tx": `${city.nudge.tablet.x}px`,
                "--ty": `${city.nudge.tablet.y}px`,
                "--dx": `${city.nudge.desktop.x}px`,
                "--dy": `${city.nudge.desktop.y}px`,
              } as React.CSSProperties
            }
          >
            <CityMarker
              city={city}
              holding={holding === city.name}
              holdMs={HOLD_MS}
              onEnter={(marker, now) => enter(city, marker, now)}
              onLeave={leave}
            />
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
