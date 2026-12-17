"use client";

import { useState } from "react";
import BmiField from "@/features/bmi/components/BmiField";
import BmiPanel from "@/features/bmi/components/BmiPanel";
import BmiResult from "@/features/bmi/components/BmiResult";
import { HEIGHT, WEIGHT } from "@/features/bmi/lib/bmi-utils";
import { useI18n } from "@/lib/i18n/provider";

/** Type the two numbers; the result on the photo changes at once. `children` is the section's heading. */
const BmiGauge = ({ children }: { children: React.ReactNode }) => {
  const { t } = useI18n();
  const [height, setHeight] = useState("178");
  const [weight, setWeight] = useState("65");

  return (
    // At full screen the panel's own padding and this one end on the site's shared edge.
    <div className="xl:px-[max(0px,calc(var(--fn-edge)-3.5rem))]">
    <BmiPanel result={<BmiResult height={height} weight={weight} />}>
      {children}
      <div className="grid max-w-xl grid-cols-2 gap-3 sm:gap-4">
        <BmiField label={t.home.heightLabel} value={height} onChange={setHeight} limits={HEIGHT} />
        <BmiField label={t.home.weightLabel} value={weight} onChange={setWeight} limits={WEIGHT} />
      </div>
    </BmiPanel>
    </div>
  );
};

export default BmiGauge;
