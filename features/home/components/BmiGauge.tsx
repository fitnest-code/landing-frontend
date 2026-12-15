"use client";

import { useState } from "react";
import { BMI_MAX, BMI_MIN, getBmiMeta } from "@/features/bmi/lib/bmi-utils";
import { cn } from "@/lib/utils";

const RANGES = [
  { key: "underweight", to: 18.5, color: "#68B9FF" },
  { key: "normal", to: 25, color: "#00DBDB" },
  { key: "overweight", to: 30, color: "#FF9D02" },
  { key: "obesity", to: Infinity, color: "#FF6B6B" },
] as const;

// The dial: one line every 3 degrees over half a circle.
const TICKS = Array.from({ length: 61 }, (_, index) => {
  const bmi = BMI_MIN + ((BMI_MAX - BMI_MIN) * index) / 60;
  return { bmi, angle: index * 3, color: RANGES.find((range) => bmi < range.to)!.color };
});

const CARD = "rounded-3xl bg-black/[0.04] dark:bg-white/5";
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
  healthyWeightLabel: string;
  labels: Record<(typeof RANGES)[number]["key"], string>;
};

const BmiGauge = ({ bmiLabel, heightLabel, weightLabel, healthyWeightLabel, labels }: Props) => {
  const [height, setHeight] = useState(178);
  const [weight, setWeight] = useState(65);
  const squaredHeight = (height / 100) ** 2;
  // Rounded first, so the range always matches the number on screen.
  const bmi = Math.round((weight / squaredHeight) * 10) / 10;
  const active = RANGES.find((range) => range.key === getBmiMeta(bmi).key)!;

  const sliders = [
    { label: heightLabel, unit: "cm", value: height, set: setHeight, min: 140, max: 210 },
    { label: weightLabel, unit: "kg", value: weight, set: setWeight, min: 40, max: 150 },
  ];

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-5 lg:grid-cols-[3fr_2fr]">
      <div className={cn(CARD, "relative flex flex-col items-center justify-center gap-8 overflow-hidden p-6 md:p-10")}>
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-2/3 opacity-15 blur-3xl transition-colors duration-500"
          style={{ backgroundColor: active.color, borderRadius: "50% 50% 0 0" }}
        />
        <div className="relative w-full max-w-lg">
          <svg viewBox="0 0 300 160" aria-hidden className="w-full">
            {TICKS.map((tick) => {
              const lit = tick.bmi <= Math.max(bmi, BMI_MIN);
              return (
                <line
                  key={tick.angle}
                  x1={8}
                  x2={30}
                  y1={150}
                  y2={150}
                  strokeWidth={3}
                  strokeLinecap="round"
                  stroke={lit ? tick.color : "currentColor"}
                  transform={`rotate(${tick.angle} 150 150)`}
                  className={cn("text-heading transition-[stroke,opacity] duration-300", !lit && "opacity-15")}
                />
              );
            })}
          </svg>
          <output className="absolute inset-x-0 bottom-0 flex flex-col items-center text-center">
            <span className="text-sm text-title max-sm:sr-only">{bmiLabel}</span>
            <span className="text-5xl leading-tight font-medium text-heading tabular-nums md:text-7xl">
              {bmi.toFixed(1)}
            </span>
            <span
              className="mt-1 rounded-full px-4 py-1 text-sm font-semibold text-brand transition-colors duration-300"
              style={{ backgroundColor: active.color }}
            >
              {labels[active.key]}
            </span>
          </output>
        </div>
      </div>

      <div className="grid gap-5">
        {sliders.map((slider) => (
          <label key={slider.label} className={cn(CARD, "flex flex-col items-center gap-2 p-6 text-center")}>
            <span className="text-sm text-title">{slider.label}</span>
            <span className="text-3xl text-heading tabular-nums">
              {slider.value} <span className="text-base text-title">{slider.unit}</span>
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
        <div className={cn(CARD, "flex flex-col items-center gap-2 p-6 text-center")}>
          <p className="text-sm text-title">{healthyWeightLabel}</p>
          <p className="text-3xl text-heading tabular-nums">
            {Math.ceil(18.5 * squaredHeight)}–{Math.floor(24.9 * squaredHeight)}{" "}
            <span className="text-base text-title">kg</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BmiGauge;
