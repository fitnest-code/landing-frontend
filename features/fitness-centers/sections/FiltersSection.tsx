"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CaretDownIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

export type GymsFiltersValue = {
  query: string;
  city: string;
  rayon: string;
  category: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

const fieldClass = "flex h-12 w-full items-center gap-3 rounded-xl bg-black/[0.04] px-4 text-base text-ink dark:bg-white/5";

type FilterSelectProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

const FilterSelect = ({ label, value, options, onChange }: FilterSelectProps) => {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      const inside = rootRef.current?.contains(event.target as Node);
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !inside) setOpen(false);
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative flex min-w-0 flex-1 flex-col gap-2">
      <span id={`${id}-label`} className="truncate text-sm text-title">
        {label}
      </span>
      <button
        id={`${id}-value`}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => setOpen((current) => !current)}
        className={fieldClass}
      >
        <span className="truncate">{value || t.centers.allOption}</span>
        <CaretDownIcon size={18} className={cn("ml-auto shrink-0 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: reduceMotion ? 0 : 0.15 } }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: EASE }}
            role="listbox"
            aria-labelledby={`${id}-label`}
            className="absolute inset-x-0 top-full origin-top z-20 mt-2 max-h-72 overflow-auto rounded-2xl border border-border-muted bg-surface p-1 shadow-[0_12px_32px_rgba(1,23,41,0.12)]"
          >
            {["", ...options].map((option) => (
              <li key={option}>
                <button
                  type="button"
                  role="option"
                  aria-selected={option === value}
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-black/[0.04] dark:hover:bg-white/10",
                    option === value ? "text-turquoise" : "text-ink",
                  )}
                >
                  {option || t.centers.allOption}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

type FiltersSectionProps = {
  value: GymsFiltersValue;
  cities: string[];
  rayons: string[];
  categories: string[];
  onChange: (value: GymsFiltersValue) => void;
};

const FiltersSection = ({ value, cities, rayons, categories, onChange }: FiltersSectionProps) => {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        <FilterSelect
          label={t.centers.cityDistrict}
          value={value.city}
          options={cities}
          onChange={(city) => onChange({ ...value, city, rayon: "" })}
        />
        <AnimatePresence initial={false}>
          {rayons.length > 0 && (
            // --open runs from 0 to 1: it is the width beside the other fields, and the height on phones.
            <motion.div
              initial={{ "--open": 0, opacity: 0 }}
              animate={{ "--open": 1, opacity: 1 }}
              exit={{ "--open": 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE }}
              className="flex min-w-0 max-sm:-mt-[calc((1-var(--open))*1rem)] max-sm:h-[calc(var(--open)*4.75rem)] sm:-ml-[calc((1-var(--open))*1rem)] sm:basis-0 sm:[flex-grow:var(--open)]"
            >
              <FilterSelect
                label={t.centers.rayon}
                value={value.rayon}
                options={rayons}
                onChange={(rayon) => onChange({ ...value, rayon })}
              />
            </motion.div>
          )}
        </AnimatePresence>
        {categories.length > 0 && (
          <FilterSelect
            label={t.centers.trainingTypes}
            value={value.category}
            options={categories}
            onChange={(category) => onChange({ ...value, category })}
          />
        )}
      </div>
      <label className={cn(fieldClass, "focus-within:outline-2 focus-within:outline-cyan")}>
        <MagnifyingGlassIcon size={20} className="shrink-0 text-title" />
        <input
          type="search"
          value={value.query}
          onChange={(event) => onChange({ ...value, query: event.target.value })}
          placeholder={t.centers.searchPlace}
          aria-label={t.centers.searchPlace}
          className="h-full w-full bg-transparent outline-none placeholder:text-title"
        />
      </label>
    </div>
  );
};

export default FiltersSection;
