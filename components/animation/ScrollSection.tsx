"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

const SPRING = { stiffness: 140, damping: 30, mass: 0.6 };

/**
 * Follows the scroll position: the section grows to full width as it arrives,
 * then fades as it leaves. It does not shrink on the way out: that would widen the
 * gap to the next section. Scales from the top edge only, so
 * links to a section (#plans) still land in the right place.
 */
const ScrollSection = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const arriving = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const leaving = useScroll({ target: ref, offset: ["end 0.4", "end start"] });
  const enter = useSpring(arriving.scrollYProgress, SPRING);
  const exit = useSpring(leaving.scrollYProgress, SPRING);

  const scale = useTransform(() => 0.9 + 0.1 * enter.get());
  const opacity = useTransform(() => Math.min(0.3 + 1.4 * enter.get(), 1) - 0.6 * exit.get());
  const radius = useTransform(() => 48 * Math.max(1 - enter.get(), exit.get()));
  const borderRadius = useMotionTemplate`${radius}px`;

  return (
    <div ref={ref}>
      <motion.div
        style={reduceMotion ? undefined : { scale, opacity, borderRadius, transformOrigin: "50% 0%" }}
        className="overflow-clip"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default ScrollSection;
