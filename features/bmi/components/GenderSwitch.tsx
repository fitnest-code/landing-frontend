import { cn } from "@/lib/utils";
import type { Gender } from "../lib/bmi-utils";

type Props = {
  label: string;
  options: { value: Gender; label: string }[];
  value: Gender | null;
  onChange: (value: Gender) => void;
};

/** Two options with one pill that slides to the chosen one. Nothing is chosen at first. */
const GenderSwitch = ({ label, options, value, onChange }: Props) => (
  <div role="group" aria-label={label} className="relative grid grid-cols-2 rounded-xl bg-ink/[0.07] p-1 dark:bg-white/10">
    <span
      aria-hidden
      className={cn(
        "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-lg bg-cyan shadow-md transition-[translate,scale,opacity] duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none",
        value === null && "scale-75 opacity-0",
        value === options[1].value && "translate-x-full",
      )}
    />
    {options.map((option) => {
      const chosen = value === option.value;
      return (
        <button
          key={option.value}
          type="button"
          aria-pressed={chosen}
          onClick={() => onChange(option.value)}
          className={cn(
            "group relative h-10 cursor-pointer rounded-lg text-[0.8125rem] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:text-sm xl:text-base",
            chosen && "text-brand",
          )}
        >
          {!chosen && (
            // A light twin of the pill grows under the cursor.
            <span
              aria-hidden
              className="absolute inset-0 scale-75 rounded-lg bg-white/70 opacity-0 dark:bg-white/15 transition-[scale,opacity] duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 motion-reduce:transition-none"
            />
          )}
          <span className="relative">{option.label}</span>
        </button>
      );
    })}
  </div>
);

export default GenderSwitch;
