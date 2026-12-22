"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { useScroll, useSpring, useTransform } from "framer-motion";
import { useMediaQuery } from "@/lib/use-media-query";
import { useCssVariable } from "./use-css-variable";

export const SCROLL_SPRING = { stiffness: 180, damping: 32, mass: 0.5 };

/** The screens on which .fn-focus moves in globals.css. */
const MOVES = "(min-width: 64rem) and (min-height: 42rem) and (prefers-reduced-motion: no-preference)";

const Follow = ({ target }: { target: RefObject<HTMLDivElement | null> }) => {
  const { scrollYProgress } = useScroll({ target, offset: ["start 0.4", "end 0.6"] });
  const zoom = useSpring(useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0, 1, 1, 0]), SCROLL_SPRING);
  // For cards that start as a ring and move to their places while the panel is held (.fn-app-card).
  const spread = useSpring(useTransform(scrollYProgress, [0.28, 0.62], [0, 1]), SCROLL_SPRING);
  useCssVariable(target, "--fn-zoom", zoom);
  useCssVariable(target, "--fn-spread", spread);
  return null;
};

/**
 * On big screens the page stops at this panel while it grows from a card to the full screen, then back.
 * The sizes are in globals.css (.fn-focus); phones and people who turned motion off get a plain card.
 */
const FocusZoom = ({ background, children }: { background: ReactNode; children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  // Each new value restyles everything inside, so screens that show no movement do not follow the scroll.
  const moves = useMediaQuery(MOVES);

  return (
    <div ref={ref} className="fn-focus px-(--fn-edge)">
      {moves && <Follow target={ref} />}
      <div className="fn-focus-stage relative isolate overflow-hidden rounded-3xl">
        {background}
        <div className="fn-focus-content">{children}</div>
      </div>
    </div>
  );
};

export default FocusZoom;
