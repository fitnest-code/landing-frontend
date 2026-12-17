"use client";

import { useRef, type ReactNode } from "react";
import { motion, type MotionStyle, useScroll, useSpring } from "framer-motion";
import { SCROLL_SPRING } from "./FocusZoom";

/**
 * On wide screens the page holds this part still while its cards arrive with the scroll, and goes on when all are in place.
 * How long and how the cards move is in globals.css (.fn-pin, .fn-step, .fn-rise).
 */
const PinnedRow = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.5", "end end"] });
  const progress = useSpring(scrollYProgress, SCROLL_SPRING);

  return (
    <motion.div ref={ref} style={{ "--fn-progress": progress } as MotionStyle} className="fn-pin">
      <div className="fn-pin-stage">{children}</div>
    </motion.div>
  );
};

export default PinnedRow;
