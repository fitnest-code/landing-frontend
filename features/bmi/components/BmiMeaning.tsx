"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

/** The four ranges next to a photo. */
const BmiMeaning = () => {
  const { t } = useI18n();
  const rows = [
    { range: t.bmi.ranges.underweight, label: t.home.bmiLow },
    { range: t.bmi.ranges.normal, label: t.home.bmiNormal, healthy: true },
    { range: t.bmi.ranges.overweight, label: t.home.bmiOver },
    { range: t.bmi.ranges.obesity, label: t.home.bmiObese },
  ];

  return (
    <section className="grid items-center gap-10 pt-section lg:grid-cols-2 lg:gap-16">
      <div className="relative aspect-4/3 overflow-hidden rounded-3xl lg:aspect-5/6 lg:max-h-[34rem] lg:w-full">
        <Image
          src="/images/pic2.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 544px, 100vw"
          className="object-cover object-[50%_45%]"
        />
      </div>
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-4">
          <h2 className="text-[1.75rem] leading-[1.2] text-balance text-heading md:text-4xl">{t.bmi.meaningTitle}</h2>
          <p className="text-base leading-7 text-pretty text-desc-2 dark:text-title">{t.bmi.meaningDescription}</p>
        </header>
        <dl>
          {rows.map(({ range, label, healthy }) => (
            <div
              key={label}
              className={cn(
                "flex items-center justify-between gap-4 px-5 py-4 text-heading",
                healthy ? "rounded-2xl bg-cyan text-brand" : "border-b border-border-muted last:border-0",
              )}
            >
              <dt className="text-base">{label}</dt>
              <dd className="text-xl font-medium whitespace-nowrap">{range}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default BmiMeaning;
