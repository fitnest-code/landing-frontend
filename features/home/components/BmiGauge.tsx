"use client";

import { useState } from "react";
import { BMI_MAX, BMI_MIN, getBmiMeta } from "@/features/bmi/lib/bmi-utils";
import { cn } from "@/lib/utils";

const ARC = "M 20 150 A 130 130 0 0 1 280 150";
const RANGES = [
  { key: "underweight", from: BMI_MIN, to: 18.5, color: "#68B9FF" },
  { key: "normal", from: 18.5, to: 25, color: "#00DBDB" },
  { key: "overweight", from: 25, to: 30, color: "#FF9D02" },
  { key: "obesity", from: 30, to: BMI_MAX, color: "#EF4444" },
] as const;

const percent = (bmi: number) =>
  ((Math.min(Math.max(bmi, BMI_MIN), BMI_MAX) - BMI_MIN) / (BMI_MAX - BMI_MIN)) * 100;

// Drawn by hand: browsers give the native track a dark colour in light mode.
const SLIDER = cn(
  "my-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-black/10 bg-linear-to-r from-cyan to-cyan bg-no-repeat dark:bg-white/15",
  "focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-cyan",
  "[&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-cyan [&::-webkit-slider-thumb]:bg-white",
  "[&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-cyan [&::-moz-range-thumb]:bg-white",
);

type Props = {
  bmiLabel: string;
  heightLabel: string;
  weightLabel: string;
  labels: Record<(typeof RANGES)[number]["key"], string>;
};

const BmiGauge = ({ bmiLabel, heightLabel, weightLabel, labels }: Props) => {
  const [height, setHeight] = useState(178);
  const [weight, setWeight] = useState(65);
  // Rounded first, so the range always matches the number on screen.
  const bmi = Math.round((weight / (height / 100) ** 2) * 10) / 10;
  const active = getBmiMeta(bmi).key;

  const sliders = [
    { label: heightLabel, unit: "cm", value: height, set: setHeight, min: 140, max: 210 },
    { label: weightLabel, unit: "kg", value: weight, set: setWeight, min: 40, max: 150 },
  ];

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-10 rounded-3xl bg-black/[0.04] p-6 md:p-10 dark:bg-white/5">
      <div className="relative w-full max-w-md">
        <svg viewBox="0 0 300 165" aria-hidden className="w-full overflow-visible">
          {RANGES.map((range) => {
            const start = percent(range.from);
            const length = percent(range.to) - start - 1;
            return (
              <path
                key={range.key}
                d={ARC}
                pathLength={100}
                fill="none"
                stroke={range.color}
                strokeWidth={14}
                strokeDasharray={`${length} 200`}
                strokeDashoffset={-start}
                className={cn("transition-opacity duration-300", range.key !== active && "opacity-30")}
              />
            );
          })}
          <g
            className="origin-[150px_150px] transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `rotate(${percent(bmi) * 1.8}deg)` }}
          >
            <circle cx={20} cy={150} r={12} className="fill-white stroke-brand" strokeWidth={5} />
          </g>
        </svg>
        <output className="absolute inset-x-0 bottom-0 flex flex-col items-center text-center">
          <span className="text-sm text-title">{bmiLabel}</span>
          <span className="text-5xl font-medium text-heading tabular-nums md:text-6xl">{bmi.toFixed(1)}</span>
          <span className="mt-1 font-medium text-heading">{labels[active]}</span>
        </output>
      </div>

      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {RANGES.map((range) => (
          <li
            key={range.key}
            className={cn("flex items-center gap-2", range.key === active ? "text-heading" : "text-title")}
          >
            <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: range.color }} />
            {labels[range.key]}
          </li>
        ))}
      </ul>

      <div className="grid w-full gap-8 md:grid-cols-2 md:gap-10">
        {sliders.map((slider) => (
          <label key={slider.label} className="flex flex-col items-center gap-3 text-center">
            <span className="text-sm text-title">{slider.label}</span>
            <span className="text-2xl text-heading tabular-nums">
              {slider.value} <span className="text-sm text-title">{slider.unit}</span>
            </span>
            <input
              type="range"
              min={slider.min}
              max={slider.max}
              value={slider.value}
              onChange={(event) => slider.set(Number(event.target.value))}
              aria-label={slider.label}
              aria-valuetext={`${slider.value} ${slider.unit}`}
              style={{
                backgroundSize: `${((slider.value - slider.min) / (slider.max - slider.min)) * 100}% 100%`,
              }}
              className={SLIDER}
            />
          </label>
        ))}
      </div>
    </div>
  );
};

export default BmiGauge;
