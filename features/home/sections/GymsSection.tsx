import Link from "next/link";
import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import Container from "@/components/common/Container";
import GymSlider from "@/features/fitness-centers/components/GymSlider";
import { getLandingGymsV2PageServer } from "@/lib/api/landing-v2";
import HomeArrow from "../components/HomeArrow";

const GymsSection = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.home;
  const { items } = await getLandingGymsV2PageServer(locale);

  return (
    <section id="gyms" className="scroll-mt-28 bg-page py-16 md:py-20">
      <Container>
        <GymSlider
          gyms={items}
          title={t.gymsHeading}
          titleAs="h2"
          centered
          action={
            <Link
              href={addLocaleToPathname("/fitness-centers", locale)}
              className="inline-flex items-center gap-2 text-base font-semibold text-turquoise transition-colors hover:text-cyan"
            >
              {t.allGyms}
              <HomeArrow className="size-6" />
            </Link>
          }
        />
      </Container>
    </section>
  );
};

export default GymsSection;
