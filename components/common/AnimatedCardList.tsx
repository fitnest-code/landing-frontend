"use client";

import type { Key, ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type AnimatedCardListProps<T> = {
  items: T[];
  getKey: (item: T) => Key;
  children: (item: T) => ReactNode;
  className?: string;
};

/** A grid of cards that follows its filters: cards that stay glide to their new place, the others fade in and out. */
const AnimatedCardList = <T,>({ items, getKey, children, className }: AnimatedCardListProps<T>) => (
  <MotionConfig reducedMotion="user">
    <ul className={cn("relative grid gap-5 lg:grid-cols-2", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((item, index) => (
          <motion.li
            key={getKey(item)}
            layout="position"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            // Only the first rows come one after another; the ones below are not seen yet.
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE, delay: 0.06 + Math.min(index, 7) * 0.04 } }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
            transition={{ layout: { duration: 0.5, ease: EASE } }}
            className="min-w-0"
          >
            {children(item)}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  </MotionConfig>
);

export default AnimatedCardList;
