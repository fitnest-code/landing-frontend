import Container from "@/components/common/Container";
import { getMessages } from "@/lib/i18n/server";
import { getGymPage, getLandingFilters, getLandingStats } from "@/lib/api/landing-server";
import FitnessCentersListSection from "./sections/FitnessCentersListSection";
import { toPageRequest, type ListSearch } from "./lib/list-search";

const FitnessCentersPage = async ({ search }: { search: ListSearch }) => {
  const { locale, messages } = await getMessages();

  const [stats, first, filters] = await Promise.all([
    getLandingStats(),
    getGymPage(locale, toPageRequest(search)),
    getLandingFilters("gyms", locale),
  ]);

  return (
    <div className="bg-page text-ink">
      <Container className="flex flex-col gap-10 py-12 md:py-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-[2rem] leading-[1.2] text-heading md:text-5xl">
            {messages.centers.heroTitle.replace("{n}", String(stats?.gymCount || "-"))}
          </h1>
          <p className="max-w-xl text-base leading-7 text-title">{messages.centers.heroDescription}</p>
        </div>
        <FitnessCentersListSection first={first} firstSearch={search} filters={filters} />
      </Container>
    </div>
  );
};

export default FitnessCentersPage;
