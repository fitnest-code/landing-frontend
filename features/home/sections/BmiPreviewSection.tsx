import FocusZoom from "@/components/animation/FocusZoom";
import { BMI_BACKGROUND } from "@/features/bmi/components/BmiPanel";
import { getMessages } from "@/lib/i18n/server";
import BmiGauge from "../components/BmiGauge";
import SectionHeading from "../components/SectionHeading";

const BmiPreviewSection = async () => {
  const { messages } = await getMessages();

  return (
    <section className="bg-surface py-section">
      <FocusZoom background={<div className={`absolute inset-0 -z-10 ${BMI_BACKGROUND}`} />}>
        <BmiGauge>
          <SectionHeading
            title={messages.home.bmiHeading}
            titleClassName="font-medium text-[2rem] leading-[1.2] text-heading md:text-5xl md:leading-[1.2]"
          />
        </BmiGauge>
      </FocusZoom>
    </section>
  );
};

export default BmiPreviewSection;
