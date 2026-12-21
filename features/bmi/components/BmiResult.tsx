"use client";

import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import { calculateBmi, HEIGHT, isWithin, type BmiCategory } from "../lib/bmi-utils";

const RANGES: { key: BmiCategory; from: number; to: number }[] = [
  { key: "underweight", from: 15, to: 18.5 },
  { key: "normal", from: 18.5, to: 25 },
  { key: "overweight", from: 25, to: 30 },
  { key: "obesity", from: 30, to: 40 },
];

// Half a circle around (140, 145), drawn from left to right.
const ARC = "M30 145 A110 110 0 0 1 250 145";
const LIMITS = [
  { value: 18.5, x: 39, y: 51 },
  { value: 25, x: 140, y: 16 },
  { value: 30, x: 241, y: 51 },
];

export const BmiResultRow = ({ label, value }: { label: string; value: string }) => (
  <span className="flex items-baseline justify-between gap-4 text-base">
    {label}
    <span className="text-xl font-medium whitespace-nowrap">{value}</span>
  </span>
);

type Props = {
  height: string;
  weight: string;
  /** The ranges are for adults: a child gets the number, but no verdict. */
  isChild?: boolean;
  /** More rows and advice under the healthy weight. */
  children?: (category: BmiCategory | undefined) => React.ReactNode;
};

/** The half-circle gauge with the number inside; it changes while you type. */
const BmiResult = ({ height, weight, isChild = false, children }: Props) => {
  const { t } = useI18n();
  const bmi = calculateBmi(height, weight);
  const found = bmi === null || isChild ? -1 : RANGES.findIndex((range) => bmi < range.to);
  const activeIndex = bmi !== null && !isChild && found === -1 ? RANGES.length - 1 : found;
  const active = RANGES[activeIndex];
  // The four parts are equally long, so the marker moves within its own part.
  const position =
    bmi !== null && active
      ? (activeIndex + Math.min(1, Math.max(0, (bmi - active.from) / (active.to - active.from)))) / RANGES.length
      : null;
  const labels = { underweight: t.home.bmiLow, normal: t.home.bmiNormal, overweight: t.home.bmiOver, obesity: t.home.bmiObese };
  const squaredHeight = (Number(height) / 100) ** 2;

  return (
    <output className="block w-full max-w-md">
      <span className="relative block">
        <svg aria-hidden viewBox="0 0 280 160" className="w-full overflow-visible">
          {RANGES.map((range, index) => (
            <path
              key={range.key}
              d={ARC}
              pathLength={100}
              fill="none"
              stroke="currentColor"
              strokeWidth={14}
              strokeDasharray="23.8 100"
              strokeDashoffset={-(index * 25 + 0.6)}
              className={cn("transition-opacity duration-500", index === activeIndex ? "text-teal-ink" : "opacity-15")}
            />
          ))}
          {LIMITS.map(({ value, x, y }) => (
            <text key={value} x={x} y={y} textAnchor="middle" className="fill-current text-[10px] opacity-70">
              {value}
            </text>
          ))}
          {position !== null && (
            <g
              className="origin-[140px_145px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ transform: `rotate(${position * 180}deg)` }}
            >
              <circle cx={30} cy={145} r={11} strokeWidth={5} className="fill-brand-navy stroke-white" />
            </g>
          )}
        </svg>
        <span className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <span className="text-base">{t.home.bmiEyebrow}</span>
          <span className="text-7xl leading-none font-medium sm:text-8xl">{bmi === null ? "–" : bmi.toFixed(1)}</span>
        </span>
      </span>

      <span className="mt-4 flex min-h-10 justify-center">
        {active && (
          <span className="flex h-10 items-center rounded-xl bg-cyan px-5 text-base font-medium text-brand">
            {labels[active.key]}
          </span>
        )}
      </span>

      <span className="mt-8 flex flex-col gap-3 border-t border-current/15 pt-6">
        <BmiResultRow
          label={t.home.bmiHealthyWeight}
          value={
            isWithin(height, HEIGHT) && !isChild
              ? `${Math.ceil(18.5 * squaredHeight)}–${Math.floor(24.9 * squaredHeight)} kg`
              : "–"
          }
        />
        {children?.(active?.key)}
      </span>
    </output>
  );
};

export default BmiResult;
