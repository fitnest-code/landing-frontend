"use client";

import { useId, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type PillGroupProps<T extends string | number> = {
  label: string;
  /** `highlight`: the chosen pill's own colours, in place of the brand's. */
  options: { value: T; label: ReactNode; tag?: ReactNode; highlight?: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

/** A row of choices in one pill; the highlight slides to the chosen one. */
const PillGroup = <T extends string | number>({ label, options, value, onChange, className }: PillGroupProps<T>) => {
  const highlightId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("grid w-full auto-cols-fr max-[359px]:auto-cols-auto grid-flow-col gap-1 rounded-2xl bg-black/[0.04] p-1.5 dark:bg-white/5", className)}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "group/pill relative h-11 cursor-pointer rounded-xl text-sm max-[359px]:text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:text-base",
              selected ? (option.highlight ? "text-brand" : "text-white dark:text-brand") : "text-heading",
            )}
          >
            {selected ? (
              // One shared element: it slides from the old option to the new one.
              <motion.span
                aria-hidden
                layoutId={highlightId}
                transition={
                  reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }
                }
                className={cn("absolute inset-0 rounded-xl shadow-md", option.highlight ?? "bg-brand dark:bg-cyan")}
              />
            ) : (
              // A lighter twin of the chosen pill grows under the cursor.
              <span
                aria-hidden
                className="absolute inset-0 scale-90 rounded-xl bg-white opacity-0 shadow-[0_2px_8px_rgba(2,22,42,0.1)] transition-[scale,opacity] duration-300 ease-out group-hover/pill:scale-100 group-hover/pill:opacity-100 motion-reduce:transition-none dark:bg-white/15 dark:shadow-none"
              />
            )}
            <span className="relative">{option.label}</span>
            {option.tag}
          </button>
        );
      })}
    </div>
  );
};

export default PillGroup;
