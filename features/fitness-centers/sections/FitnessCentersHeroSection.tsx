import Container from "@/components/common/Container";
import { getMessages } from "@/lib/i18n/server";
import type { LandingGymV2 } from "@/lib/api/landing-v2";
import { Reveal } from "@/components/animation";
import GymSlider from "../components/GymSlider";

type FitnessCentersHeroSectionProps = {
  gymCount: number | null;
  gyms: LandingGymV2[];
};

const FitnessCentersHeroSection = async ({
  gymCount,
  gyms,
}: FitnessCentersHeroSectionProps) => {
  const { messages } = await getMessages();
  const countLabel = gymCount == null ? "-" : String(gymCount);

  return (
    <section className="overflow-hidden bg-surface">
      <Container className="py-12 md:py-16">
        <Reveal variant="up">
          <GymSlider
            gyms={gyms}
            eyebrow={messages.centers.eyebrow}
            title={messages.centers.heroTitle.replace("{n}", countLabel)}
            description={messages.centers.heroDescription}
          />
        </Reveal>
      </Container>
    </section>
  );
};

export default FitnessCentersHeroSection;
