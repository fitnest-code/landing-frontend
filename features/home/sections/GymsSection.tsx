import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import Container from "@/components/common/Container";
import GymSlider from "@/features/fitness-centers/components/GymSlider";
import { getLandingGyms } from "@/lib/api/landing-server";
import CtaLink from "../components/CtaLink";

const GymsSection = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.home;
  const gyms = await getLandingGyms(locale, 12);

  return (
    <section id="gyms" className="scroll-mt-28 bg-page py-section">
      <Container className="flex flex-col gap-12">
        <GymSlider
          gyms={gyms}
          title={t.gymsHeading}
          titleAs="h2"
          centered
        />
        <CtaLink href={addLocaleToPathname("/fitness-centers", locale)}>{t.allGyms}</CtaLink>
      </Container>
    </section>
  );
};

export default GymsSection;
