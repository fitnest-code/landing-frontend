"use client";

import { useEffect } from "react";

/** Every button, and every link drawn as a button or card, has rounded corners. */
const PRESSABLE = 'button:not(:disabled), [role="button"], a[class*="rounded"]';

/** A soft light spreads from the point that was pressed. It is drawn in its own layer over the button, so the button never changes size and its styles are not touched. */
const PressEffect = () => {
  useEffect(() => {
    const press = (event: PointerEvent) => {
      const target = (event.target as Element).closest?.<HTMLElement>(PRESSABLE);
      if (!target || event.button !== 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const box = target.getBoundingClientRect();
      const { borderRadius, color } = getComputedStyle(target);
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      const radius = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));

      const layer = document.createElement("span");
      layer.ariaHidden = "true";
      layer.style.cssText = `position:fixed;left:${box.left}px;top:${box.top}px;width:${box.width}px;height:${box.height}px;border-radius:${borderRadius};overflow:hidden;pointer-events:none;z-index:60`;
      const light = document.createElement("span");
      light.style.cssText = `position:absolute;left:${x - radius}px;top:${y - radius}px;width:${radius * 2}px;height:${radius * 2}px;border-radius:50%;background:radial-gradient(circle,${color} 55%,transparent 72%)`;
      layer.append(light);
      document.body.append(layer);
      light.animate(
        [
          { transform: "scale(0.15)", opacity: 0.22 },
          { transform: "scale(1.4)", opacity: 0 },
        ],
        { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
      ).onfinish = () => layer.remove();
    };
    document.addEventListener("pointerdown", press);
    return () => document.removeEventListener("pointerdown", press);
  }, []);

  return null;
};

export default PressEffect;
