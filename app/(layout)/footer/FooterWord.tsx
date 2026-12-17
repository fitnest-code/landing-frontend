"use client";

import { useEffect } from "react";
import { motion, type MotionValue, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

/** Where each letter starts in the word and how wide it is, so the letters can move on their own. */
const LETTERS = [
  ["F", -22, 180.6],
  ["i", 158.6, 75],
  ["t", 233.6, 109.6],
  ["N", 343.1, 229.1],
  ["e", 572.2, 171.9],
  ["s", 744.1, 150.3],
  ["t", 894.4, 109.6],
] as const;

/** 0 → 1 while someone scrolls past the end of the page, then back to 0. */
const useEndPull = (disabled: boolean) => {
  const pull = useMotionValue(0);

  useEffect(() => {
    if (disabled) return;
    let release: ReturnType<typeof setTimeout>;
    let wasAtEnd = true;
    const atEnd = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const stretch = (amount: number) => {
      pull.set(Math.min(1, amount));
      clearTimeout(release);
      release = setTimeout(() => pull.set(0), 110);
    };
    // Fingers and the keyboard send no wheel events, so arriving at the end gives one push by itself.
    const onScroll = () => {
      const end = atEnd();
      if (end && !wasAtEnd) stretch(0.7);
      wasAtEnd = end;
    };
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 0 && atEnd()) stretch(event.deltaY / 80);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      clearTimeout(release);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
    };
  }, [pull, disabled]);

  return pull;
};

const Letter = ({ index, pull }: { index: number; pull: MotionValue<number> }) => {
  const [letter, x, width] = LETTERS[index];
  const reduceMotion = useReducedMotion();
  // Each letter is a little softer than the one before it, so the bounce runs through the word.
  const stretch = useSpring(pull, { stiffness: 420 - index * 35, damping: 11 });
  // Not clamped: the swing past both ends is the bounce.
  const scaleY = useTransform(stretch, [0, 1], [1, 1.09], { clamp: false });

  return (
    <motion.g
      variants={{ hidden: { y: 240 }, shown: { y: 0 } }}
      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 15, delay: index * 0.06 }}
    >
      <motion.text
        x={x}
        y="232"
        textLength={width}
        lengthAdjust="spacingAndGlyphs"
        fill="url(#footer-word)"
        style={{ scaleY, originY: 1 }}
        className="text-[300px] font-bold"
      >
        {letter}
      </motion.text>
    </motion.g>
  );
};

/** The name across the whole width, cut by the bottom edge. Its letters jump up one by one and bounce at the end of the page. */
const FooterWord = () => {
  const reduceMotion = useReducedMotion();
  const pull = useEndPull(Boolean(reduceMotion));

  return (
    <motion.svg
      viewBox="0 0 1000 200"
      aria-hidden
      initial="hidden"
      whileInView="shown"
      viewport={{ amount: 0.4 }}
      className="block w-full overflow-visible"
    >
      <defs>
        {/* Measured on the drawing, not the letters, whose lower part is cut off. */}
        <linearGradient id="footer-word" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="10">
          <stop offset="0" stopColor="#b8f5f3" />
          <stop offset="0.45" stopColor="#00dbdb" />
          <stop offset="1" stopColor="#006f80" />
        </linearGradient>
      </defs>
      {LETTERS.map((_, index) => (
        <Letter key={index} index={index} pull={pull} />
      ))}
    </motion.svg>
  );
};

export default FooterWord;
