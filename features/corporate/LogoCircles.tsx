"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { GymLogo } from "@/features/home/components/LogoRotator";
import { cn } from "@/lib/utils";

type Logo = { name: string; logoUrl: string };

/** Lengths are percentages of the box's width. Rows of two and three, each circle the same distance from its neighbours. */
const SIZE = 31.6;
const STEP = 34.2;
const ROW_STEP = STEP * 0.866;
const ROWS = [2, 3, 2, 3];
const HEIGHT = ROW_STEP * (ROWS.length - 1) + SIZE;

const CIRCLES = ROWS.flatMap((count, row) =>
  Array.from({ length: count }, (_, column) => {
    const x = (column - (count - 1) / 2) * STEP;
    const y = (row - (ROWS.length - 1) / 2) * ROW_STEP;
    return { left: 50 + x - SIZE / 2, top: ((row * ROW_STEP) / HEIGHT) * 100, fromCentre: Math.hypot(x, y) };
  }),
);

/** The wait for each percent away from the middle. */
const DELAY_MS = 12;

const pickLogos = (logos: Logo[]) => {
  const left = [...logos];
  return CIRCLES.map(() => left.splice(Math.floor(Math.random() * left.length), 1)[0]);
};

/** The circles open from the middle outwards. Other partners on each visit: the page itself is cached, so the browser picks them. */
const LogoCircles = ({ logos }: { logos: Logo[] }) => {
  const [picked, setPicked] = useState<Logo[]>([]);
  const ref = useRef<HTMLUListElement>(null);
  const open = useInView(ref, { once: true, amount: 0.35 });

  useEffect(() => {
    const frame = requestAnimationFrame(() => setPicked(pickLogos(logos)));
    return () => cancelAnimationFrame(frame);
  }, [logos]);

  return (
    <ul ref={ref} className="relative w-full" style={{ aspectRatio: `100 / ${HEIGHT}` }}>
      {CIRCLES.map(({ left, top, fromCentre }, index) => (
        // The circles stay white in the dark theme, so the logos stay dark.
        <li
          key={index}
          className={cn(
            "group absolute aspect-square overflow-hidden rounded-full bg-white shadow-[0_2px_8px_rgba(1,23,41,0.1)] transition-[scale,opacity] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none [&_img]:scale-100! [&_img]:brightness-100! [&_img]:invert-0!",
            !open && "scale-0 opacity-0",
          )}
          style={{ width: `${SIZE}%`, left: `${left}%`, top: `${top}%`, transitionDelay: `${Math.round(fromCentre * DELAY_MS)}ms` }}
        >
          {picked[index] && <GymLogo url={picked[index].logoUrl} name={picked[index].name} />}
        </li>
      ))}
    </ul>
  );
};

export default LogoCircles;
