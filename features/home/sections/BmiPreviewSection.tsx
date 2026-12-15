import { getMessages } from "@/lib/i18n/server";
import Container from "@/components/common/Container";
import BmiGauge from "../components/BmiGauge";
import SectionHeading from "../components/SectionHeading";

const BmiPreviewSection = async () => {
  const { messages } = await getMessages();
  const t = messages.home;

  return (
    <section className="bg-surface py-section">
      <Container className="flex flex-col gap-12">
        <SectionHeading centered title={t.bmiHeading} />
        <BmiGauge
          bmiLabel={t.bmiEyebrow}
          heightLabel={t.heightLabel}
          weightLabel={t.weightLabel}
          healthyWeightLabel={t.bmiHealthyWeight}
          labels={{ underweight: t.bmiLow, normal: t.bmiNormal, overweight: t.bmiOver, obesity: t.bmiObese }}
        />
      </Container>
    </section>
  );
};

export default BmiPreviewSection;
