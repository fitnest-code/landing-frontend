"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { formatManat } from "@/features/offers/lib/price";

/** Counts from the old number to the new one when it changes; shows the real number from the start. */
const RollingNumber = ({ value }: { value: number }) => {
  const reduceMotion = useReducedMotion();
  const current = useMotionValue(value);
  // Whole numbers while it counts, the exact one at the end.
  const text = useTransform(current, (now) => formatManat(now === value ? now : Math.round(now)));

  useEffect(() => {
    const controls = animate(current, value, {
      duration: reduceMotion ? 0 : 0.6,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [current, value, reduceMotion]);

  return <motion.span className="tabular-nums">{text}</motion.span>;
};

export default RollingNumber;
