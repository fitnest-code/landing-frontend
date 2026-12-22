import { useEffect, type RefObject } from "react";
import type { MotionValue } from "framer-motion";

/** Writes a moving number into a CSS variable of the element, and takes it away again at the end. */
export const useCssVariable = (ref: RefObject<HTMLElement | null>, name: string, value: MotionValue<number>) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const write = (latest: number) => element.style.setProperty(name, String(latest));
    write(value.get());
    const stop = value.on("change", write);
    return () => {
      stop();
      element.style.removeProperty(name);
    };
  }, [ref, name, value]);
};
