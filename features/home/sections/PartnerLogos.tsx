import { getMessages } from "@/lib/i18n/server";
import { getLandingStatsServer } from "@/lib/api/landing";
import { getLandingGymLogosServer } from "@/lib/api/landing-v2";
import { withGymCount } from "@/lib/i18n/with-gym-count";
import Container from "@/components/common/Container";
import LogoRotator from "../components/LogoRotator";

const PartnerLogos = async () => {
  const { messages, locale } = await getMessages();
  const [logos, stats] = await Promise.all([
    getLandingGymLogosServer(48),
    getLandingStatsServer(locale),
  ]);
  // Gyms can share one picture; show each picture once.
  const unique = [...new Map(logos.map((logo) => [logo.logoUrl, logo])).values()];
  if (unique.length === 0) return null;

  return (
    <section className="bg-page pt-6 md:pt-10">
      <Container>
        <div className="rounded-3xl bg-black/[0.04] p-3 dark:bg-white/5">
          <LogoRotator logos={unique} />
          <p className="pt-5 pb-3 text-center text-sm font-medium text-ink">
            {withGymCount(messages.home.whyCards[1].title, stats?.gymCount)}
          </p>
        </div>
      </Container>
    </section>
  );
};

export default PartnerLogos;
