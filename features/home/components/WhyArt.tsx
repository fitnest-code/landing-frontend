"use client";

import { MotionConfig } from "framer-motion";
import {
  BarbellIcon,
  BasketballIcon,
  BoxingGloveIcon,
  CheckIcon,
  CursorIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  PersonSimpleBikeIcon,
  PersonSimpleRunIcon,
  PersonSimpleSwimIcon,
  PersonSimpleTaiChiIcon,
  QrCodeIcon,
  SoccerBallIcon,
  TennisBallIcon,
  VolleyballIcon,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Part, useCycle } from "./StepArt";

const ACTIVITIES = [
  BarbellIcon,
  PersonSimpleSwimIcon,
  PersonSimpleTaiChiIcon,
  BoxingGloveIcon,
  PersonSimpleRunIcon,
  PersonSimpleBikeIcon,
  SoccerBallIcon,
  TennisBallIcon,
  BasketballIcon,
  VolleyballIcon,
];

const dot = "flex size-10 items-center justify-center rounded-full border-2 border-surface bg-cyan text-brand";

/** Loop: cursor comes in, clicks the button, the button confirms, reset. */
const QrClick = ({ label, confirmed }: { label: string; confirmed: string }) => {
  const step = useCycle(4, 900); // 0 away, 1 arrived, 2 pressed, 3 confirmed
  const done = step === 3;

  return (
    <Part className="relative">
      {step === 2 && (
        <span className="absolute inset-0 rounded-xl bg-cyan motion-safe:animate-ping" />
      )}
      <div
        className={cn(
          "relative flex min-w-60 items-center justify-center gap-2 rounded-xl bg-cyan px-6 py-3 font-medium text-brand shadow-[0_0_48px_rgba(0,219,219,0.45)] transition-transform duration-200",
          step === 2 && "scale-90",
        )}
      >
        {done ? <CheckIcon size={20} weight="bold" /> : <QrCodeIcon size={20} />}
        {done ? confirmed : label}
      </div>
      <CursorIcon
        size={28}
        weight="fill"
        className={cn(
          "absolute right-6 -bottom-4 text-heading transition-all duration-700 ease-in-out",
          step === 0 && "translate-x-12 translate-y-10",
          step === 2 && "scale-75",
          done && "translate-x-6 translate-y-5",
        )}
      />
    </Part>
  );
};

// Positions on the 256px orbit, every 90 degrees starting upper left.
const ORBIT = [
  { Icon: MapPinIcon, at: "top-[14.6%] left-[14.6%]" },
  { Icon: PersonSimpleSwimIcon, at: "top-[14.6%] left-[85.4%]" },
  { Icon: PersonSimpleTaiChiIcon, at: "top-[85.4%] left-[85.4%]" },
  { Icon: PersonSimpleRunIcon, at: "top-[85.4%] left-[14.6%]" },
];

const arts = {
  qr: (label: string, confirmed: string) => <QrClick label={label} confirmed={confirmed} />,
  network: () => (
    <div className="relative m-5 size-64 shrink-0">
      <div className="absolute inset-0 rounded-full border border-cyan/40" />
      <Part className="absolute inset-12 flex items-center justify-center rounded-full bg-cyan text-white shadow-[0_0_64px_rgba(0,219,219,0.4)]">
        <BarbellIcon size={76} weight="fill" />
      </Part>
      {/* The ring turns; each icon turns the other way so it stays upright. */}
      <div className="absolute inset-0 motion-safe:animate-[spin_24s_linear_infinite]">
        {ORBIT.map(({ Icon, at }, index) => (
          <div key={at} className={cn("absolute -translate-1/2", at)}>
            <Part order={index + 1}>
              <span className={cn(dot, "motion-safe:animate-[spin_24s_linear_infinite_reverse]")}>
                <Icon size={18} weight="bold" />
              </span>
            </Part>
          </div>
        ))}
      </div>
    </div>
  ),
  search: (label: string) => (
    <Part className="flex w-full max-w-sm items-center justify-between gap-3 rounded-xl border-2 border-surface bg-cyan px-5 py-3 text-brand shadow-[0_0_48px_rgba(0,219,219,0.35)]">
      {label}
      <MagnifyingGlassIcon size={22} />
    </Part>
  ),
  activities: () => (
    <div className="grid grid-cols-5 gap-3">
      {ACTIVITIES.map((Icon, index) => (
        <Part key={index} order={index * 0.4} className={cn(dot, (index === 4 || index === 5) && "opacity-50")}>
          <Icon size={20} weight="bold" />
        </Part>
      ))}
    </div>
  ),
};

type WhyArtProps = { art: keyof typeof arts; label?: string; confirmed?: string };

const WhyArt = ({ art, label = "", confirmed = "" }: WhyArtProps) => (
  <MotionConfig reducedMotion="user">
    <div aria-hidden className="flex size-full items-center justify-center">
      {arts[art](label, confirmed)}
    </div>
  </MotionConfig>
);

export default WhyArt;
