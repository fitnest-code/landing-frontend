import { getMessages } from "@/lib/i18n/server";
import BmiGauge from "../components/BmiGauge";
import SectionHeading from "../components/SectionHeading";

const BmiPreviewSection = async () => {
  const { messages } = await getMessages();

  return (
    <section className="bg-surface px-3 py-section md:px-5">
      <BmiGauge>
        <SectionHeading
          title={messages.home.bmiHeading}
          titleClassName="font-medium text-[2rem] leading-[1.2] text-white md:text-5xl md:leading-[1.2]"
        />
      </BmiGauge>
    </section>
  );
};

export default BmiPreviewSection;
