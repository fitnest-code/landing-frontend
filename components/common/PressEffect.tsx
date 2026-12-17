"use client";

import { useEffect } from "react";

/** Every button, and every link drawn as a button or card, has rounded corners. */
const PRESSABLE = 'button:not(:disabled), [role="button"], a[class*="rounded"]';

/** What is pressed dims at once and comes back softly. Nothing moves, and the button's own styles are not touched. */
const PressEffect = () => {
  useEffect(() => {
    const press = (event: PointerEvent) => {
      const target = (event.target as Element).closest?.<HTMLElement>(PRESSABLE);
      if (!target || event.button !== 0) return;
      // Big cards dim less: the same change on a large photo looks like a flash.
      const opacity = target.offsetHeight > 96 ? 0.88 : 0.65;
      target.animate([{ opacity, offset: 0 }], { duration: 350, easing: "ease-out" });
    };
    document.addEventListener("pointerdown", press);
    return () => document.removeEventListener("pointerdown", press);
  }, []);

  return null;
};

export default PressEffect;
