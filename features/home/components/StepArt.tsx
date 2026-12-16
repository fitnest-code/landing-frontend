"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import {
  BarbellIcon,
  CheckIcon,
  DownloadSimpleIcon,
  MapPinIcon,
  QrCodeIcon,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { APPLE_EASE } from "@/components/animation/Reveal";

// Parts inherit "hidden"/"visible" from the Stagger around the cards, so they play on scroll.
const appear: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.9 },
  visible: (order: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.25 + order * 0.18, ease: APPLE_EASE },
  }),
};

export const Part = ({ order = 0, className, children }: { order?: number; className?: string; children?: React.ReactNode }) => (
  <motion.div variants={appear} custom={order} className={className}>
    {children}
  </motion.div>
);

/** Loops 0..length-1 while `running`. Reduced motion stays on `still`. */
const useCycle = (running: boolean, length: number, ms: number, still = 0) => {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduceMotion || !running) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % length), ms);
    return () => clearInterval(timer);
  }, [reduceMotion, running, length, ms]);

  return reduceMotion ? still : step;
};

const PLANS = [
  { name: "Bronze", color: "#d9a574" },
  { name: "Silver", color: "#c3cbdc" },
  { name: "Gold", color: "#e8cd96" },
  { name: "Platinum", color: "#68696d" },
];

/** App icon that fills its progress bar, then shows it is installed. */
const DownloadArt = ({ running }: { running: boolean }) => {
  const done = useCycle(running, 2, 2200, 1) === 1;

  return (
    <Part className="flex flex-col items-center gap-7">
      <div className="relative">
        <img src="/images/home/logo-mark.webp" alt="" className="size-24 rounded-3xl bg-brand-navy object-contain p-4" />
        <span className="absolute -right-2 -bottom-2 flex size-8 items-center justify-center rounded-full bg-cyan text-brand">
          {done ? <CheckIcon size={16} weight="bold" /> : <DownloadSimpleIcon size={16} weight="bold" />}
        </span>
      </div>
      <div className="h-1 w-32 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
        <div
          className={cn(
            "h-full origin-left rounded-full bg-cyan",
            done ? "scale-x-100 transition-transform duration-[1600ms]" : "scale-x-0",
          )}
        />
      </div>
    </Part>
  );
};

/** The four real tiers, with the selection walking down them. */
const PlansArt = ({ running }: { running: boolean }) => {
  const selected = useCycle(running, PLANS.length, 1400, PLANS.length - 1);

  return (
    <div className="flex w-40 flex-col divide-y divide-black/10 dark:divide-white/10">
      {PLANS.map((plan, index) => (
        <Part key={plan.name} order={index * 0.6}>
          <div
            className={cn(
              "flex items-center gap-3 py-2.5 text-heading transition-opacity duration-500",
              index !== selected && "opacity-45",
            )}
          >
            <span className="size-3 rounded-full" style={{ background: plan.color }} />
            {plan.name}
            <CheckIcon
              size={16}
              weight="bold"
              className={cn(
                "ml-auto text-turquoise transition-opacity duration-500",
                index === selected ? "opacity-100" : "opacity-0",
              )}
            />
          </div>
        </Part>
      ))}
    </div>
  );
};

/** A QR code in a camera frame: the line runs over it, then the entry is confirmed. */
const QrArt = ({ running, chips }: { running: boolean; chips: string[] }) => {
  const confirmed = useCycle(running, 2, 2200, 1) === 1;

  return (
    <Part className="flex flex-col items-center gap-4">
      <div className="relative flex size-32 items-center justify-center text-heading">
        {["top-0 left-0 rounded-tl-2xl border-t-3 border-l-3", "top-0 right-0 rounded-tr-2xl border-t-3 border-r-3", "bottom-0 left-0 rounded-bl-2xl border-b-3 border-l-3", "bottom-0 right-0 rounded-br-2xl border-b-3 border-r-3"].map((corner) => (
          <span key={corner} className={cn("absolute size-7 border-cyan", corner)} />
        ))}
        <QrCodeIcon size={92} className={cn("transition-opacity duration-500", confirmed && "opacity-20")} />
        <span
          className={cn(
            "absolute inset-x-3 top-4 h-0.5 rounded-full bg-cyan",
            confirmed ? "opacity-0" : "translate-y-24 transition-transform duration-[1800ms] ease-in-out",
          )}
        />
        <span
          className={cn(
            "absolute flex size-12 items-center justify-center rounded-full bg-cyan text-brand transition-[scale,opacity] duration-500",
            confirmed ? "scale-100 opacity-100" : "scale-50 opacity-0",
          )}
        >
          <CheckIcon size={24} weight="bold" />
        </span>
      </div>
      <p className="text-sm font-medium text-heading">{chips[confirmed ? 1 : 0]}</p>
    </Part>
  );
};

/** A small street map: you in the middle, gyms around, the nearest one highlighted. */
const MapArt = () => (
  <Part className="relative h-40 w-52">
    <svg viewBox="0 0 208 160" className="size-full" fill="none">
      <g className="stroke-black/[0.07] mask-[radial-gradient(closest-side,black_60%,transparent)] dark:stroke-white/10" strokeWidth="9">
        <path d="M-10 46 220 26M-10 118 220 104M52 -10 70 170M150 -10 138 170" />
      </g>
      <motion.path
        d="M62 112 L104 108 L141 105 L146 52"
        className="stroke-cyan"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0 },
          visible: { pathLength: 1, transition: { delay: 0.7, duration: 1.2 } },
        }}
      />
    </svg>
    <span className="absolute top-[104px] left-[54px] flex size-4 items-center justify-center">
      <span className="absolute size-full rounded-full bg-cyan motion-safe:animate-ping" />
      <span className="relative size-4 rounded-full border-2 border-white bg-cyan" />
    </span>
    <Part order={4} className="absolute top-[22px] left-[130px]">
      <span className="flex size-8 items-center justify-center rounded-full bg-brand-navy text-white dark:bg-cyan dark:text-brand">
        <BarbellIcon size={16} weight="fill" />
      </span>
    </Part>
    <Part order={2} className="absolute top-4 left-5 text-title">
      <MapPinIcon size={20} weight="fill" />
    </Part>
    <Part order={3} className="absolute right-4 bottom-4 text-title">
      <MapPinIcon size={20} weight="fill" />
    </Part>
  </Part>
);

const arts = [
  (running: boolean) => <DownloadArt running={running} />,
  (running: boolean) => <PlansArt running={running} />,
  () => <MapArt />,
  (running: boolean, chips: string[]) => <QrArt running={running} chips={chips} />,
];

const StepArt = ({ step, chips }: { step: number; chips: string[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} aria-hidden className="flex h-60 items-center justify-center">
        {arts[step]?.(onScreen, chips)}
      </div>
    </MotionConfig>
  );
};

export default StepArt;
