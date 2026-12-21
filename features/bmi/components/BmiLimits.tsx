"use client";

import { Baby01Icon, BirthdayCakeIcon, BodyPartMuscleIcon, FemaleSymbolIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useI18n } from "@/lib/i18n/provider";

const ICONS = {
  muscle: BodyPartMuscleIcon,
  gender: FemaleSymbolIcon,
  age: BirthdayCakeIcon,
  pregnancy: Baby01Icon,
};

/** Who should read the result with care. */
const BmiLimits = () => {
  const { t } = useI18n();

  return (
    <section className="flex flex-col gap-12 pt-section">
      <header className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-[1.75rem] leading-[1.2] text-balance text-heading md:text-4xl">{t.bmi.limitsTitle}</h2>
        <p className="max-w-lg text-base leading-7 text-balance text-desc-2 dark:text-title">{t.bmi.limitsDescription}</p>
      </header>
      <ul className="grid gap-5 sm:grid-cols-2">
        {t.bmi.limits.map(({ id, title, description }) => (
          // Same frame as the gym and store cards.
          <li
            key={id}
            className="flex flex-col gap-3 rounded-3xl border border-border-muted bg-surface p-6 shadow-[0_12px_32px_rgba(2,22,42,0.06)] sm:p-8"
          >
            <h3 className="flex items-center gap-3 text-xl leading-snug text-heading">
              <HugeiconsIcon aria-hidden icon={ICONS[id]} size={28} className="shrink-0 text-turquoise" />
              {title}
            </h3>
            <p className="text-base leading-7 text-pretty text-desc-2 dark:text-title">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BmiLimits;
