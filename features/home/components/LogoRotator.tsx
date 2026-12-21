"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import type { LandingLogo } from "@/lib/api/landing";
import { cn } from "@/lib/utils";
import { useLogoPictures } from "./monochrome-logo";

const SLOTS = 12;
const SWAP_MS = 2000;

export const GymLogo = ({ url, name }: { url: string; name: string }) => {
  const pictures = useLogoPictures(url);

  if (!pictures) return null;
  // Both pictures grow together, so the colours fade in exactly over the grey logo.
  const place =
    "absolute top-1/5 left-1/8 h-3/5 w-3/4 object-contain transition-transform duration-500 ease-out motion-safe:group-hover:scale-105";
  return (
    <>
      {/* The dark grey logo becomes white on the navy cards. */}
      {pictures.grey && <img src={pictures.grey} alt={name} className={cn(place, "dark:opacity-85 dark:brightness-0 dark:invert")} />}
      <div
        aria-hidden
        className={cn("absolute inset-0 bg-white transition-opacity duration-500 ease-out group-hover:opacity-100", pictures.grey && "opacity-0")}
        style={{ backgroundColor: pictures.background }}
      >
        <img src={pictures.colored} alt="" className={place} />
      </div>
    </>
  );
};

type Cards = { shown: number[]; lastSlot: number };

const initialCards = (count: number): Cards => ({
  shown: Array.from({ length: SLOTS }, (_, slot) => {
    if (count > SLOTS) return slot;
    // Too few gyms for two rows: repeat, starting the second row half a list ahead.
    const row = Math.floor(slot / (SLOTS / 2));
    return ((slot % (SLOTS / 2)) + row * Math.floor(count / 2)) % count;
  }),
  lastSlot: -1,
});

const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];

/** Changes one random card (never the same one twice running) to one of the least shown logos. */
const swapOne = ({ shown, lastSlot }: Cards, count: number): Cards => {
  const slot = pick([...shown.keys()].filter((i) => i !== lastSlot));
  const others = [...Array(count).keys()].filter((i) => i !== shown[slot]);
  const uses = (logo: number) => shown.filter((i) => i === logo).length;
  const fewest = Math.min(...others.map(uses));
  const next = pick(others.filter((i) => uses(i) === fewest));
  return { shown: shown.map((logo, i) => (i === slot ? next : logo)), lastSlot: slot };
};

const LogoRotator = ({ logos }: { logos: LandingLogo[] }) => {
  const [cards, setCards] = useState(() => initialCards(logos.length));
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLUListElement>(null);
  const onScreen = useInView(ref);
  // Recolouring the logos is heavy, so it waits until the visitor scrolls near them.
  const near = useInView(ref, { once: true, margin: "300px" });
  // A logo must not change under the pointer.
  const canRotate = onScreen && !reduceMotion && !hovered && logos.length > 1;

  useEffect(() => {
    if (!canRotate) return;
    const timer = setInterval(() => setCards((c) => swapOne(c, logos.length)), SWAP_MS);
    return () => clearInterval(timer);
  }, [canRotate, logos.length]);

  return (
    <ul
      ref={ref}
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {cards.shown.map((index, slot) => {
        const logo = logos[index % logos.length];

        return (
          <li
            key={slot}
            className="group relative aspect-[3/2] overflow-hidden rounded-xl border border-black/5 bg-white dark:border-white/10 dark:bg-surface"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={logo.gymId}
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                {near && <GymLogo url={logo.logoUrl} name={logo.name} />}
              </motion.div>
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
};

export default LogoRotator;
