"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { GymLogo } from "@/features/home/components/LogoRotator";
import { CIRCLES, FRAMES_PER_SECOND, pour, RADIUS, type Pose } from "./pour";

type Logo = { name: string; logoUrl: string };

/** Falls that settle into a low pile, so it always fits the card (see pour.test.mjs). */
const SEEDS = [1710504, 443464, 39595, 1781775, 293003, 1211607, 1393744, 807738];
const SIZE = RADIUS * 2;

const random = (count: number) => Math.floor(Math.random() * count);

const pickLogos = (logos: Logo[]) => {
  const left = [...logos];
  return Array.from({ length: CIRCLES }, () => left.splice(random(left.length), 1)[0]);
};

/** Percentages of the circle's own size, so a resized card keeps the circles touching. */
const toTransform = ({ x, y, angle }: Pose) =>
  `translate(${(((x - RADIUS) / SIZE) * 100).toFixed(2)}%, ${((-(y - RADIUS) / SIZE) * 100).toFixed(2)}%) rotate(${angle.toFixed(3)}rad)`;

/** Other partners on each visit. The page itself is cached, so the browser picks them. */
const LogoPile = ({ logos }: { logos: Logo[] }) => {
  const [picked, setPicked] = useState<Logo[]>([]);
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  useEffect(() => {
    const frame = requestAnimationFrame(() => setPicked(pickLogos(logos)));
    return () => cancelAnimationFrame(frame);
  }, [logos]);

  useEffect(() => {
    if (!inView || !ref.current) return;
    const frames = pour(SEEDS[random(SEEDS.length)]);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const falls = [...ref.current.children].map((circle, index) =>
      circle.animate(
        frames.map((poses) => ({ transform: toTransform(poses[index]) })),
        { duration: calm ? 0 : (frames.length / FRAMES_PER_SECOND) * 1000, fill: "forwards" },
      ),
    );
    return () => falls.forEach((fall) => fall.cancel());
  }, [inView]);

  return (
    <ul ref={ref} className="relative size-full">
      {Array.from({ length: CIRCLES }, (_, index) => (
        // Waits above the card until the fall starts.
        <li key={index} className="absolute bottom-0 left-0 p-0.5" style={{ width: `${SIZE * 100}%`, transform: "translateY(-600%)" }}>
          {/* The circles stay white in the dark theme, so the logos stay dark. */}
          <div className="group relative aspect-square overflow-hidden rounded-full bg-white shadow-[0_2px_8px_rgba(1,23,41,0.1)] [&_img]:brightness-100! [&_img]:invert-0! [&_img]:scale-100!">
            {picked[index] && <GymLogo url={picked[index].logoUrl} name={picked[index].name} />}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default LogoPile;
