"use client";

import { useRef, type ReactNode } from "react";
import { motion, type MotionStyle, useScroll, useSpring, useTransform } from "framer-motion";

export const SCROLL_SPRING = { stiffness: 180, damping: 32, mass: 0.5 };

/**
 * On big screens the page stops at this panel while it grows from a card to the full screen, then back.
 * The sizes are in globals.css (.fn-focus); phones and people who turned motion off get a plain card.
 */
const FocusZoom = ({ background, children }: { background: ReactNode; children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.4", "end 0.6"] });
  const zoom = useSpring(useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0, 1, 1, 0]), SCROLL_SPRING);
  // For cards that start as a ring and move to their places while the panel is held (.fn-app-card).
  const spread = useSpring(useTransform(scrollYProgress, [0.28, 0.62], [0, 1]), SCROLL_SPRING);

  return (
    <motion.div ref={ref} style={{ "--fn-zoom": zoom, "--fn-spread": spread } as MotionStyle} className="fn-focus px-(--fn-edge)">
      <div className="fn-focus-stage relative isolate overflow-hidden rounded-3xl">
        {background}
        <div className="fn-focus-content">{children}</div>
      </div>
    </motion.div>
  );
};

export default FocusZoom;
