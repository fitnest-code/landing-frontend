"use client";

import { useState } from "react";
import { BMI_MAX, BMI_MIN, getBmiMeta, normalizeDecimalInput } from "@/features/bmi/lib/bmi-utils";
import { cn } from "@/lib/utils";

const RANGES = [
  { key: "underweight", from: BMI_MIN, to: 18.5, color: "#68B9FF" },
  { key: "normal", from: 18.5, to: 25, color: "#00DBDB" },
  { key: "overweight", from: 25, to: 30, color: "#FF9D02" },
  { key: "obesity", from: 30, to: BMI_MAX, color: "#FF6B6B" },
] as const;

// The same limits as on the BMI page.
const HEIGHT = { min: 80, max: 250, unit: "cm" };
const WEIGHT = { min: 25, max: 300, unit: "kg" };
const isWithin = (value: string, { min, max }: { min: number; max: number }) =>
  Number(value) >= min && Number(value) <= max;

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  limits: typeof HEIGHT;
};

const Field = ({ label, value, onChange, limits }: FieldProps) => {
  const valid = isWithin(value, limits);
  return (
    <label
      className={cn(
        "block cursor-text rounded-2xl bg-white/[0.07] px-5 pt-4 pb-3 ring-1 ring-white/10 transition-[background-color,box-shadow] duration-300 hover:bg-white/10 focus-within:bg-white/10 focus-within:ring-2 focus-within:ring-cyan",
        !valid && "ring-[#FF6B6B] focus-within:ring-[#FF6B6B]",
      )}
    >
      <span className="flex justify-between gap-2 text-sm text-white/70">
        {label}
        {!valid && <span role="alert" className="whitespace-nowrap text-[#FF9C9C]">{`${limits.min}–${limits.max}`}</span>}
      </span>
      <span className="flex items-baseline gap-2">
        <input
          value={value}
          onChange={(event) => onChange(normalizeDecimalInput(event.target.value).slice(0, 5))}
          // The old number is replaced as soon as you type.
          onFocus={(event) => event.target.select()}
          inputMode="decimal"
          autoComplete="off"
          aria-invalid={!valid}
          className="field-sizing-content min-w-[1ch] bg-transparent text-5xl leading-tight font-medium text-white outline-none md:text-6xl"
        />
        <span className="text-lg text-white/60">{limits.unit}</span>
      </span>
    </label>
  );
};

type Props = {
  /** The section's heading, above the two fields. */
  children: React.ReactNode;
  bmiLabel: string;
  heightLabel: string;
  weightLabel: string;
  healthyWeightLabel: string;
  labels: Record<(typeof RANGES)[number]["key"], string>;
};

/** Type the two numbers; the result on the photo changes at once. */
const BmiGauge = ({ children, bmiLabel, heightLabel, weightLabel, healthyWeightLabel, labels }: Props) => {
  const [height, setHeight] = useState("178");
  const [weight, setWeight] = useState("65");
  const hasHeight = isWithin(height, HEIGHT);
  const squaredHeight = (Number(height) / 100) ** 2;
  // Rounded first, so the range always matches the number on screen.
  const bmi =
    hasHeight && isWithin(weight, WEIGHT) ? Math.round((Number(weight) / squaredHeight) * 10) / 10 : null;
  const activeIndex = bmi === null ? -1 : RANGES.findIndex((range) => range.key === getBmiMeta(bmi).key);
  const active = RANGES[activeIndex];
  // The four parts are equally wide, so the marker moves within its own part.
  const position =
    bmi === null ? 0 : (activeIndex + Math.min(1, Math.max(0, (bmi - active.from) / (active.to - active.from)))) * 25;

  return (
    <div className="grid lg:min-h-[38rem] lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-10 p-6 pt-10 sm:p-10 lg:p-14 xl:pl-20">
        {children}
        <div className="grid max-w-xl grid-cols-2 gap-3 sm:gap-4">
          <Field label={heightLabel} value={height} onChange={setHeight} limits={HEIGHT} />
          <Field label={weightLabel} value={weight} onChange={setWeight} limits={WEIGHT} />
        </div>
      </div>

      {/* Over the photo: see BmiPreviewSection. */}
      <div className="flex items-end p-3 max-lg:pt-72 sm:p-6 lg:justify-center lg:p-10">
        <output className="block w-full max-w-md rounded-3xl bg-brand-navy/45 p-6 text-white ring-1 ring-white/15 backdrop-blur-xl max-lg:mx-auto">
          <span className="flex items-end justify-between gap-4">
            <span>
              <span className="block text-sm text-white/70">{bmiLabel}</span>
              <span className="block text-6xl leading-none font-medium">{bmi === null ? "–" : bmi.toFixed(1)}</span>
            </span>
            {active && (
              <span
                className="rounded-full px-4 py-1.5 text-sm font-semibold text-brand transition-colors duration-300"
                style={{ backgroundColor: active.color }}
              >
                {labels[active.key]}
              </span>
            )}
          </span>

          <span aria-hidden className="relative mt-6 grid grid-cols-4 gap-1">
            {RANGES.map((range, index) => (
              <span
                key={range.key}
                className={cn("h-2 transition-opacity duration-500 first:rounded-l-full", index === 3 && "rounded-r-full", index !== activeIndex && "opacity-30")}
                style={{ backgroundColor: range.color }}
              />
            ))}
            {bmi !== null && (
              <span
                className="absolute -top-1.5 size-5 -translate-x-1/2 rounded-full border-4 border-white bg-brand shadow-md transition-[left] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{ left: `clamp(10px, ${position}%, calc(100% - 10px))` }}
              />
            )}
          </span>
          <span aria-hidden className="relative mt-2 block h-4 text-xs text-white/60">
            {[18.5, 25, 30].map((limit, index) => (
              <span key={limit} className="absolute -translate-x-1/2" style={{ left: `${(index + 1) * 25}%` }}>
                {limit}
              </span>
            ))}
          </span>

          <span className="mt-5 flex items-baseline justify-between gap-4 border-t border-white/15 pt-4 text-sm text-white/70">
            {healthyWeightLabel}
            <span className="text-lg font-medium whitespace-nowrap text-white">
              {hasHeight ? `${Math.ceil(18.5 * squaredHeight)}–${Math.floor(24.9 * squaredHeight)} kg` : "–"}
            </span>
          </span>
        </output>
      </div>
    </div>
  );
};

export default BmiGauge;
