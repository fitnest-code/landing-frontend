import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import Container from "@/components/common/Container";
import GymSlider from "@/features/fitness-centers/components/GymSlider";
import { getLandingGymsV2PageServer } from "@/lib/api/landing-v2";
import CtaLink from "../components/CtaLink";

const GymsSection = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.home;
  const { items } = await getLandingGymsV2PageServer(locale);

  return (
    <section id="gyms" className="scroll-mt-28 bg-page py-section">
      <Container>
        <GymSlider
          gyms={items}
          title={t.gymsHeading}
          titleAs="h2"
          centered
          action={
            <CtaLink href={addLocaleToPathname("/fitness-centers", locale)}>{t.allGyms}</CtaLink>
          }
        />
      </Container>
    </section>
  );
};

export default GymsSection;
