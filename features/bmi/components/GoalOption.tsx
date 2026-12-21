"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import type { DisplayGoal } from "../lib/goal-display";

type Props = { goal: DisplayGoal; checked: boolean; onChange: () => void };

const GoalOption = ({ goal, checked, onChange }: Props) => {
  const [broken, setBroken] = useState(false);

  return (
    <label className="group flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl bg-page px-5 text-base font-medium sm:min-h-32 sm:flex-col sm:justify-center sm:px-2 sm:text-center sm:text-sm text-heading transition-colors duration-300 hover:bg-brand/10 has-checked:bg-brand has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cyan dark:bg-white/5 dark:hover:bg-white/15 dark:has-checked:bg-white dark:has-checked:text-brand">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      {goal.imageSrc && !broken ? (
        // eslint-disable-next-line @next/next/no-img-element -- a small SVG from the admin panel
        <img
          src={goal.imageSrc}
          alt=""
          // It can fail before React is ready to hear about it.
          ref={(image) => {
            if (image?.complete && !image.naturalWidth) setBroken(true);
          }}
          onError={() => setBroken(true)}
          className="size-6 shrink-0 object-contain sm:size-8 group-has-checked:brightness-0 group-has-checked:invert dark:group-has-checked:invert-0"
        />
      ) : (
        <HugeiconsIcon
          aria-hidden
          icon={goal.icon}
          size={24}
          className="shrink-0 sm:size-8 text-turquoise group-has-checked:text-current"
        />
      )}
      {goal.title}
    </label>
  );
};

export default GoalOption;
