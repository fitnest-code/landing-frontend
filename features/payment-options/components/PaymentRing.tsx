"use client";

import { motion, useReducedMotion } from "framer-motion";

const RADIUS = 92;
const STROKE = 9;
/** Space between two payments, with the round ends of both, as a part of the whole circle. */
const GAP = (STROKE + 7) / (2 * Math.PI * RADIUS);

/** A circle cut into equal payments, which fill one after another. `children` is in the middle. */
const PaymentRing = ({ count, children }: { count: number; children: React.ReactNode }) => {
  const reduceMotion = useReducedMotion();
  // The circle is `count` long, so each payment is 1.
  const gap = count === 1 ? 0 : GAP * count;
  const part = {
    cx: 100,
    cy: 100,
    r: RADIUS,
    pathLength: count,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: STROKE,
    strokeLinecap: "round" as const,
    strokeDasharray: `${1 - gap} ${count}`,
  };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[21rem]">
      <svg aria-hidden viewBox="0 0 200 200" className="size-full -rotate-90">
        {Array.from({ length: count }, (_, index) => (
          <g key={`${count}-${index}`} strokeDashoffset={-(index + gap / 2)}>
            <circle {...part} className="text-white/20" />
            <motion.circle
              {...part}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.1 + (index * 0.7) / count }}
            />
          </g>
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-10 text-center">{children}</div>
    </div>
  );
};

export default PaymentRing;
