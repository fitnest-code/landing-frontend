"use client";

import { useEffect, useState } from "react";
import { MotionConfig, motion, useReducedMotion, type Variants } from "framer-motion";
import {
  AppleLogoIcon,
  BarbellIcon,
  CheckIcon,
  DownloadSimpleIcon,
  GooglePlayLogoIcon,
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

export const sheet = "rounded-xl bg-surface shadow-[0_12px_32px_rgba(2,22,42,0.08)]";

/** Loops 0..length-1. Reduced motion stays on `still`. */
export const useCycle = (length: number, ms: number, still = 0) => {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % length), ms);
    return () => clearInterval(timer);
  }, [reduceMotion, length, ms]);

  return reduceMotion ? still : step;
};

const PLANS = [
  { name: "Bronze", color: "#d9a574" },
  { name: "Silver", color: "#c3cbdc" },
  { name: "Gold", color: "#e8cd96" },
  { name: "Platinum", color: "#68696d" },
];

/** App tile that fills its progress bar, then shows it is installed. */
const DownloadArt = () => {
  const done = useCycle(2, 2200, 1) === 1;

  return (
    <Part className={cn(sheet, "flex w-48 flex-col items-center gap-3 p-5")}>
      <div className="relative">
        <img src="/Logo.png" alt="" className="size-14 rounded-2xl bg-brand-navy object-contain p-2.5" />
        <span className="absolute -right-2 -bottom-2 flex size-6 items-center justify-center rounded-full bg-cyan text-brand">
          {done ? <CheckIcon size={13} weight="bold" /> : <DownloadSimpleIcon size={13} weight="bold" />}
        </span>
      </div>
      <p className="text-sm font-medium text-heading">FitNest</p>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/10">
        <div
          className={cn(
            "h-full origin-left rounded-full bg-cyan",
            done ? "scale-x-100 transition-transform duration-[1600ms]" : "scale-x-0",
          )}
        />
      </div>
      <div className="flex gap-3 text-title">
        <AppleLogoIcon size={18} weight="fill" />
        <GooglePlayLogoIcon size={18} weight="fill" />
      </div>
    </Part>
  );
};

/** The four real tiers, with the selection walking down them. */
const PlansArt = () => {
  const selected = useCycle(PLANS.length, 1400, PLANS.length - 1);

  return (
    <div className="flex w-48 flex-col gap-2">
      {PLANS.map((plan, index) => (
        <Part key={plan.name} order={index * 0.6}>
          <div
            className={cn(
              sheet,
              "flex items-center gap-3 border-2 px-3 py-2 text-sm text-heading transition-all duration-500",
              index === selected ? "scale-105 border-cyan" : "border-transparent",
            )}
          >
            <span className="size-3 rounded-full" style={{ background: plan.color }} />
            {plan.name}
            <CheckIcon
              size={14}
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

/** A small street map: you in the middle, gyms around, the nearest one highlighted. */
const MapArt = () => (
  <Part className={cn(sheet, "relative h-40 w-52 overflow-hidden")}>
    <svg viewBox="0 0 208 160" className="size-full" fill="none">
      <g className="stroke-black/[0.07] dark:stroke-white/10" strokeWidth="9">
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
      <span className="relative size-4 rounded-full border-2 border-surface bg-cyan" />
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
  () => <DownloadArt />,
  () => <PlansArt />,
  () => <MapArt />,
  // Scan the QR code
  (chips: string[]) => (
    <div className="flex flex-col items-center">
      <Part order={0}>
        <div className={cn(sheet, "-rotate-6 px-4 py-2 text-sm")}>{chips[0]}</div>
      </Part>
      <Part order={1} className="z-10 -mt-1">
        <div className="flex items-center gap-2 rounded-xl bg-brand-navy px-4 py-2.5 text-sm text-white dark:bg-cyan dark:text-brand">
          <QrCodeIcon size={18} />
          {chips[1]}
        </div>
      </Part>
      <Part order={2} className="-mt-1 translate-x-5">
        <div className={cn(sheet, "rotate-6 px-4 py-2 text-sm")}>{chips[2]}</div>
      </Part>
    </div>
  ),
];

const StepArt = ({ step, chips }: { step: number; chips: string[] }) => (
  <MotionConfig reducedMotion="user">
    <div aria-hidden className="flex h-48 items-center justify-center">
      {arts[step]?.(chips)}
    </div>
  </MotionConfig>
);

export default StepArt;
