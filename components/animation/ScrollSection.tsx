"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const SPRING = { stiffness: 140, damping: 30, mass: 0.6 };

/** Follows the scroll position: the section fades in as it arrives and out as it leaves. It keeps its size, so its edges stay in line with the rest of the page. */
const ScrollSection = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const arriving = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const leaving = useScroll({ target: ref, offset: ["end 0.4", "end start"] });
  const enter = useSpring(arriving.scrollYProgress, SPRING);
  const exit = useSpring(leaving.scrollYProgress, SPRING);

  // Fully visible while still below the screen: nobody sees it there, and pale text counts as unreadable.
  const opacity = useTransform(() => (enter.get() <= 0 ? 1 : Math.min(0.3 + 1.4 * enter.get(), 1) - 0.6 * exit.get()));

  return (
    <div ref={ref}>
      <motion.div style={reduceMotion ? undefined : { opacity }} className="overflow-clip">
        {children}
      </motion.div>
    </div>
  );
};

export default ScrollSection;
