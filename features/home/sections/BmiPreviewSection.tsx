import Image from "next/image";
import { getMessages } from "@/lib/i18n/server";
import BmiGauge from "../components/BmiGauge";
import SectionHeading from "../components/SectionHeading";

const BmiPreviewSection = async () => {
  const { messages } = await getMessages();
  const t = messages.home;

  return (
    <section className="bg-surface px-3 py-section md:px-5">
      <div className="relative isolate overflow-hidden rounded-3xl bg-[linear-gradient(100deg,#0a2a47,#14426a_40%,#0a2a47_65%,#011729)]">
        {/* The photo's background is black: "lighten" leaves only the athlete on the navy. */}
        <Image
          src="/images/coach-placeholder.webp"
          alt=""
          width={1001}
          height={1500}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="absolute right-0 bottom-0 -z-10 h-[34rem] w-full object-cover object-[50%_0%] mix-blend-lighten lg:h-full lg:w-1/2 lg:mask-[linear-gradient(to_right,transparent,black_35%)]"
        />
        <BmiGauge
          bmiLabel={t.bmiEyebrow}
          heightLabel={t.heightLabel}
          weightLabel={t.weightLabel}
          healthyWeightLabel={t.bmiHealthyWeight}
          labels={{ underweight: t.bmiLow, normal: t.bmiNormal, overweight: t.bmiOver, obesity: t.bmiObese }}
        >
          <SectionHeading
            title={t.bmiHeading}
            titleClassName="font-medium text-[2rem] leading-[1.2] text-white md:text-5xl md:leading-[1.2]"
          />
        </BmiGauge>
      </div>
    </section>
  );
};

export default BmiPreviewSection;
