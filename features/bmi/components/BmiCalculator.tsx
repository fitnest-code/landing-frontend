"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import type { LandingGoal } from "@/lib/api/landing";
import { AGE, HEIGHT, isWithin, normalizeAgeInput, restingCalories, WEIGHT, type Gender } from "../lib/bmi-utils";
import BmiField, { bmiTileClass } from "./BmiField";
import BmiLeadForm from "./BmiLeadForm";
import BmiPanel, { BMI_BACKGROUND } from "./BmiPanel";
import BmiResult, { BmiResultRow } from "./BmiResult";
import GenderSwitch from "./GenderSwitch";

const HEIGHT_INPUT_ID = "bmi-height";

type Props = {
  /** Sections between the calculator and the form. */
  children?: React.ReactNode;
  initialGoals?: LandingGoal[];
  initialLocale?: string;
};

/** The calculator and the request form: the request carries the numbers typed above. */
const BmiCalculator = ({ children, initialGoals, initialLocale }: Props) => {
  const { t } = useI18n();
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<Gender | null>(null);

  const isChild = isWithin(age, AGE) && Number(age) < 18;
  const calories = isChild ? null : restingCalories({ height, weight, age, gender });

  return (
    <>
      <section className={cn("overflow-hidden rounded-3xl", BMI_BACKGROUND)}>
        <BmiPanel
          result={
            <BmiResult height={height} weight={weight} isChild={isChild}>
              {(category) => (
                <>
                  <BmiResultRow
                    label={t.bmi.restingCalories}
                    value={calories === null ? "–" : `${calories} ${t.bmi.kcal}`}
                  />
                  {/* Two lines are kept, so the card does not jump when the advice changes. */}
                  <span className="mt-1 block min-h-12 text-base leading-6 text-pretty">
                    {isChild ? t.bmi.childNote : category ? t.bmi.metaMessages[category] : t.bmi.noResult}
                  </span>
                </>
              )}
            </BmiResult>
          }
        >
          <h2 className="max-w-md text-[1.75rem] leading-[1.2] text-balance md:text-4xl">{t.bmi.panelTitle}</h2>
          <div className="grid max-w-xl grid-cols-12 gap-3 sm:gap-4">
            <BmiField
              id={HEIGHT_INPUT_ID}
              className="col-span-6"
              label={t.home.heightLabel}
              value={height}
              onChange={setHeight}
              limits={HEIGHT}
              placeholder="175"
            />
            <BmiField
              className="col-span-6"
              label={t.home.weightLabel}
              value={weight}
              onChange={setWeight}
              limits={WEIGHT}
              placeholder="70"
            />
            <BmiField
              className="col-span-4 max-[359px]:px-2 sm:col-span-6"
              label={t.bmi.age}
              value={age}
              onChange={(value) => setAge(normalizeAgeInput(value))}
              limits={AGE}
              placeholder="30"
            />
            <div className={cn(bmiTileClass, "col-span-8 flex flex-col justify-between gap-2 px-3 sm:col-span-6 sm:px-5 lg:px-3 xl:px-5")}>
              <span className="text-sm max-sm:pl-1 lg:max-xl:pl-2">{t.bmi.gender}</span>
              <GenderSwitch
                label={t.bmi.gender}
                options={[
                  { value: "male", label: t.bmi.male },
                  { value: "female", label: t.bmi.female },
                ]}
                value={gender}
                onChange={setGender}
              />
            </div>
          </div>
        </BmiPanel>
      </section>

      {children}

      <div className="pt-section">
        <BmiLeadForm
          height={height}
          weight={weight}
          age={age}
          gender={gender}
          onMissingMetrics={() => document.getElementById(HEIGHT_INPUT_ID)?.focus()}
          initialGoals={initialGoals}
          initialLocale={initialLocale}
        />
      </div>
    </>
  );
};

export default BmiCalculator;
