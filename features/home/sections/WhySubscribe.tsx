import { getMessages } from "@/lib/i18n/server";
import Container from "@/components/common/Container";
import { getLandingStatsServer } from "@/lib/api/landing";
import { withGymCount } from "@/lib/i18n/with-gym-count";
import SectionHeading from "../components/SectionHeading";
import WhyPanels from "../components/WhyPanels";

const WhySubscribe = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.home;
  const stats = await getLandingStatsServer(locale);

  return (
    <section className="bg-surface py-section">
      <Container className="flex flex-col gap-12">
        <SectionHeading title={t.whyHeading} centered />
        <WhyPanels
          cards={t.whyCards.map((card) => ({ ...card, title: withGymCount(card.title, stats?.gymCount) }))}
        />
      </Container>
    </section>
  );
};

export default WhySubscribe;
