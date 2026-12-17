import Container from "@/components/common/Container";
import SectionHeading from "@/features/home/components/SectionHeading";
import WhyPanels from "@/features/home/components/WhyPanels";
import { getMessages } from "@/lib/i18n/server";

const AboutMissionSection = async () => {
  const { messages } = await getMessages();
  const t = messages.about;

  return (
    <section className="py-section">
      <Container className="flex flex-col gap-10 md:gap-14">
        <SectionHeading centered title={t.introTitle} description={t.introText} />
        <WhyPanels
          cards={[
            {
              title: t.missionTitle,
              desc: t.missionText,
              photo: { src: "/images/coach-banner.jpg", focus: "object-[50%_30%]" },
            },
            {
              title: t.goalsTitle,
              desc: t.goalsText,
              // Mirrored, so the person stays clear of the text on the right.
              photo: { src: "/images/auth-background.webp", focus: "-scale-x-100 object-[62%_50%]" },
              alignRight: true,
            },
          ]}
        />
      </Container>
    </section>
  );
};

export default AboutMissionSection;
