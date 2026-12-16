import { getMessages } from "@/lib/i18n/server";
import { getLandingLogos, getLandingStats, getLandingStores } from "@/lib/api/landing-server";
import { withGymCount } from "@/lib/i18n/with-gym-count";
import Container from "@/components/common/Container";
import LogoRotator from "../components/LogoRotator";

const PartnerLogos = async () => {
  const { messages, locale } = await getMessages();
  const [logos, stats, stores] = await Promise.all([
    getLandingLogos(),
    getLandingStats(),
    getLandingStores(),
  ]);
  // Gyms can share one picture; show each picture once.
  const unique = [...new Map(logos.map((logo) => [logo.logoUrl, logo])).values()];
  if (unique.length === 0) return null;

  return (
    <section className="bg-page pt-section">
      <Container>
        <div className="rounded-3xl bg-black/[0.04] p-3 dark:bg-white/5">
          <LogoRotator logos={unique} />
          <p className="px-3 pt-6 pb-4 text-center text-base font-medium text-ink">
            {withGymCount(messages.home.trustedBy, stats?.gymCount && stats.gymCount + stores.length)}
          </p>
        </div>
      </Container>
    </section>
  );
};

export default PartnerLogos;
