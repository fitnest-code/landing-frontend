"use client";

import { useEffect } from "react";

/** Every button, and every link drawn as a button or card, has rounded corners. */
const PRESSABLE = 'button:not(:disabled), [role="button"], a[class*="rounded"]';

/** Buttons shrink while pressed and spring back. An animation, not CSS, so it never clashes with a button's own transitions. */
const PressEffect = () => {
  useEffect(() => {
    const press = (event: PointerEvent) => {
      const target = (event.target as Element).closest?.<HTMLElement>(PRESSABLE);
      if (!target || event.button !== 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // About the same few pixels on a small button and on a wide card.
      const pressed = 1 - Math.min(0.07, 10 / target.offsetWidth);
      const shrink = target.animate({ scale: [1, pressed] }, { duration: 110, easing: "ease-out", fill: "forwards" });

      const release = async () => {
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
        // A quick tap still shows the whole press.
        await shrink.finished;
        const spring = 1 - pressed;
        target.animate(
          { scale: [pressed, 1 + spring * 0.45, 1 - spring * 0.15, 1] },
          { duration: 420, easing: "ease-out" },
        );
        shrink.cancel();
      };
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);
    };
    document.addEventListener("pointerdown", press);
    return () => document.removeEventListener("pointerdown", press);
  }, []);

  return null;
};

export default PressEffect;
