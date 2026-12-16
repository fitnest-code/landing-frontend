import { cn } from "@/lib/utils";
import { isWithin, normalizeDecimalInput, type Limits } from "../lib/bmi-utils";

/** The frosted tile on the navy panel. */
export const bmiTileClass =
  "rounded-2xl bg-white/[0.07] px-3.5 sm:px-5 pt-4 pb-3 ring-1 ring-white/10 transition-[background-color,box-shadow] duration-300";

type Props = {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  limits: Limits;
  placeholder?: string;
  className?: string;
};

const BmiField = ({ id, label, value, onChange, limits, placeholder, className }: Props) => {
  const invalid = value !== "" && !isWithin(value, limits);
  return (
    <label
      className={cn(
        bmiTileClass,
        "block cursor-text hover:bg-white/10 focus-within:bg-white/10 focus-within:ring-2 focus-within:ring-cyan",
        invalid && "ring-2 ring-[#FF6B6B] focus-within:ring-[#FF6B6B]",
        className,
      )}
    >
      <span className="flex justify-between gap-2 text-sm">
        {label}
        {invalid && <span role="alert" className="whitespace-nowrap text-[#FF9C9C]">{`${limits.min}–${limits.max}`}</span>}
      </span>
      <span className="flex items-baseline gap-1 sm:gap-2">
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(normalizeDecimalInput(event.target.value).slice(0, 5))}
          // The old number is replaced as soon as you type.
          onFocus={(event) => event.target.select()}
          inputMode="decimal"
          autoComplete="off"
          placeholder={placeholder}
          aria-invalid={invalid}
          className="field-sizing-content min-w-[1ch] bg-transparent text-3xl leading-tight font-medium outline-none placeholder:text-white/25 sm:text-5xl lg:text-4xl xl:text-6xl"
        />
        {limits.unit && <span className="text-base opacity-70 sm:text-lg">{limits.unit}</span>}
      </span>
    </label>
  );
};

export default BmiField;
