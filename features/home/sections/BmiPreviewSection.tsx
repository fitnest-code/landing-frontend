import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import Container from "@/components/common/Container";
import BmiGauge from "../components/BmiGauge";
import CtaLink from "../components/CtaLink";
import SectionHeading from "../components/SectionHeading";

const BmiPreviewSection = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.home;

  return (
    <section className="bg-surface py-section">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col items-center gap-6">
          <SectionHeading centered title={t.bmiHeading} />
          <CtaLink href={addLocaleToPathname("/bmi", locale)}>{t.bmiCta}</CtaLink>
        </div>
        <BmiGauge
          bmiLabel={t.bmiEyebrow}
          heightLabel={t.heightLabel}
          weightLabel={t.weightLabel}
          labels={{ underweight: t.bmiLow, normal: t.bmiNormal, overweight: t.bmiOver, obesity: t.bmiObese }}
        />
      </Container>
    </section>
  );
};

export default BmiPreviewSection;
