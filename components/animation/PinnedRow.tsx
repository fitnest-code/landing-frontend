"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { useScroll, useSpring } from "framer-motion";
import { useMediaQuery } from "@/lib/use-media-query";
import { SCROLL_SPRING } from "./FocusZoom";
import { useCssVariable } from "./use-css-variable";

/** The screens on which .fn-pin holds the page in globals.css. */
const MOVES = "(min-width: 80rem) and (min-height: 43rem) and (prefers-reduced-motion: no-preference)";

const Follow = ({ target }: { target: RefObject<HTMLDivElement | null> }) => {
  const { scrollYProgress } = useScroll({ target, offset: ["start 0.5", "end end"] });
  useCssVariable(target, "--fn-progress", useSpring(scrollYProgress, SCROLL_SPRING));
  return null;
};

/**
 * On wide screens the page holds this part still while its cards arrive with the scroll, and goes on when all are in place.
 * How long and how the cards move is in globals.css (.fn-pin, .fn-step).
 */
const PinnedRow = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const moves = useMediaQuery(MOVES);

  return (
    <div ref={ref} className="fn-pin">
      {moves && <Follow target={ref} />}
      <div className="fn-pin-stage">{children}</div>
    </div>
  );
};

export default PinnedRow;
