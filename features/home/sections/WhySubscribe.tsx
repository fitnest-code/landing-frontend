import { getMessages } from "@/lib/i18n/server";
import Container from "@/components/common/Container";
import { getLandingStatsServer } from "@/lib/api/landing";
import { withGymCount } from "@/lib/i18n/with-gym-count";
import SectionHeading from "../components/SectionHeading";
import WhyPanels from "../components/WhyPanels";

/** In the order of the texts. */
const PHOTOS = [
  { src: "/images/home/why-scan-to-enter.webp", focus: "object-[22%_50%]" },
  { src: "/images/coach-about-hero.webp", focus: "object-[60%_50%]" },
  { src: "/images/home/why-nearby-gyms.webp", focus: "object-[48%_46%]" },
  { src: "/images/wellness.png", focus: "object-[68%_50%]" },
];

const WhySubscribe = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.home;
  const stats = await getLandingStatsServer(locale);

  return (
    <section className="bg-surface py-section">
      <Container className="flex flex-col gap-12">
        <SectionHeading title={t.whyHeading} centered />
        <WhyPanels
          cards={t.whyCards.map((card, index) => ({
            ...card,
            title: withGymCount(card.title, stats?.gymCount),
            photo: PHOTOS[index],
          }))}
        />
      </Container>
    </section>
  );
};

export default WhySubscribe;
