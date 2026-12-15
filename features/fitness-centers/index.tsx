import Container from "@/components/common/Container";
import { getMessages } from "@/lib/i18n/server";
import { getLandingStatsServer } from "@/lib/api/landing";
import { getAllLandingGymsV2Server, getLandingGymFiltersV2Server } from "@/lib/api/landing-v2";
import FitnessCentersListSection from "./sections/FitnessCentersListSection";
import { toMembership } from "./lib/membership";

const FitnessCentersPage = async ({ membership }: { membership?: string | null }) => {
  const { locale, messages } = await getMessages();

  const [stats, gyms, filters] = await Promise.all([
    getLandingStatsServer(locale),
    getAllLandingGymsV2Server(locale, { membership: toMembership(membership) }),
    getLandingGymFiltersV2Server(locale),
  ]);

  return (
    <div className="bg-page text-ink">
      <Container className="flex flex-col gap-10 py-12 md:py-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-[2rem] leading-[1.2] text-heading md:text-5xl">
            {messages.centers.heroTitle.replace("{n}", String(stats?.gymCount || gyms.length || "-"))}
          </h1>
          <p className="max-w-xl text-base leading-7 text-title">{messages.centers.heroDescription}</p>
        </div>
        <FitnessCentersListSection gyms={gyms} filters={filters} />
      </Container>
    </div>
  );
};

export default FitnessCentersPage;
