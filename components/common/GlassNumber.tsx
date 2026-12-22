"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LOGO_MARK } from "@/lib/constants/logo-mark";

/** How far the glass follows the pointer, in drawing units. */
const REACH_X = 230;
const REACH_Y = 50;

const Digits = () => (
  <text x="500" y="452" textAnchor="middle" fontSize="600" fontWeight="600" letterSpacing="-14" fill="var(--digits)">
    404
  </text>
);

const Mark = () => (
  <g transform="translate(262 5) scale(12.6)">
    {LOGO_MARK.map((d) => (
      <path key={d} d={d} />
    ))}
  </g>
);

/** Drawn glass, for devices that cannot show the 3D model. It slides in and then follows the pointer. */
const FlatGlass = () => {
  const still = useReducedMotion();
  const targetX = useMotionValue(-900);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 45, damping: 14 });
  const y = useSpring(targetY, { stiffness: 45, damping: 14 });
  // The digits stay in place behind the moving glass, a little shifted, as real glass would show them.
  const behindX = useTransform(x, (value) => value * -1.12);
  const behindY = useTransform(y, (value) => value * -1.12);

  useEffect(() => {
    targetX.set(0);
    if (still) {
      x.jump(0);
      return;
    }
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX.set((event.clientX / window.innerWidth - 0.5) * 2 * REACH_X);
      targetY.set((event.clientY / window.innerHeight - 0.5) * 2 * REACH_Y);
    };
    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, [still, targetX, targetY, x]);

  return (
    <>
      <defs>
        <clipPath id="fn-glass-shape">
          {LOGO_MARK.map((d) => (
            <path key={d} d={d} transform="translate(262 5) scale(12.6)" />
          ))}
        </clipPath>
        <filter id="fn-glass-blur" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        {/* Light on the bevel, a dark inner edge on the far side and a thin bright one on the near side. */}
        <filter id="fn-glass-light" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="soft" />
          <feSpecularLighting in="soft" surfaceScale="9" specularConstant="1.3" specularExponent="22" lightingColor="#fff" result="shine">
            <feDistantLight azimuth="235" elevation="38" />
          </feSpecularLighting>
          <feComposite in="shine" in2="SourceAlpha" operator="in" result="shine" />
          <feOffset in="SourceAlpha" dx="-7" dy="-8" result="near" />
          <feGaussianBlur in="near" stdDeviation="3" result="near" />
          <feComposite in="SourceAlpha" in2="near" operator="out" result="dark" />
          <feFlood floodColor="#011729" floodOpacity="0.6" />
          <feComposite in2="dark" operator="in" result="dark" />
          <feOffset in="SourceAlpha" dx="3" dy="3" result="far" />
          <feComposite in="SourceAlpha" in2="far" operator="out" result="rim" />
          <feFlood floodColor="#fff" floodOpacity="0.95" />
          <feComposite in2="rim" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="dark" />
            <feMergeNode in="shine" />
            <feMergeNode in="rim" />
          </feMerge>
        </filter>
      </defs>
      <motion.g style={{ x, y }}>
        <g clipPath="url(#fn-glass-shape)">
          <motion.g style={{ x: behindX, y: behindY }}>
            <rect x="-2000" y="-1000" width="5000" height="3000" fill="var(--behind)" />
            <g filter="url(#fn-glass-blur)" transform="translate(500 240) scale(1.14) translate(-484 -262)">
              <Digits />
            </g>
          </motion.g>
          <rect x="200" width="600" height="500" fill="#fff" opacity="0.1" />
        </g>
        <g filter="url(#fn-glass-light)">
          <Mark />
        </g>
      </motion.g>
    </>
  );
};

/** A big "404" with the FitNest figure as 3D glass in front. The model is loaded only here, after the page is shown. */
const GlassNumber = () => {
  const still = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [glass, setGlass] = useState<"loading" | "model" | "flat">("loading");

  useEffect(() => {
    let gone = false;
    let stop: (() => void) | undefined;
    Promise.all([import("./glass-model"), document.fonts.ready])
      .then(([{ startGlassModel }]) => {
        if (gone || !canvas.current) return;
        stop = startGlassModel(canvas.current, Boolean(still));
        setGlass("model");
      })
      .catch(() => {
        if (!gone) setGlass("flat");
      });
    return () => {
      gone = true;
      stop?.();
    };
  }, [still]);

  return (
    <div aria-hidden className="relative w-full max-w-[min(82rem,125svh)]">
      <svg viewBox="-40 -20 1080 540" className="h-auto w-full overflow-visible">
        <Digits />
        {glass === "flat" && <FlatGlass />}
      </svg>
      {glass !== "flat" && (
        // 130% of the drawing: MODEL_MARGIN in glass-model.
        <canvas
          ref={canvas}
          className={`pointer-events-none absolute -top-[15%] -left-[15%] h-[130%] w-[130%] max-w-none ${glass === "model" ? "" : "invisible"}`}
        />
      )}
    </div>
  );
};

export default GlassNumber;
