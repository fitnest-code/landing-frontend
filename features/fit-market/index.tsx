import Container from "@/components/common/Container";
import { toPageRequest, type ListSearch } from "@/features/fitness-centers/lib/list-search";
import { getLandingFilters, getLandingPackages, getLandingStats, getStorePage } from "@/lib/api/landing-server";
import { getMessages } from "@/lib/i18n/server";
import FitMarketListSection from "./sections/FitMarketListSection";

const FitMarketPage = async ({ search }: { search: ListSearch }) => {
  const { locale, messages } = await getMessages();
  const [stats, first, filters, packages] = await Promise.all([
    getLandingStats(),
    getStorePage(toPageRequest(search)),
    getLandingFilters("stores", locale),
    getLandingPackages(locale),
  ]);

  return (
    <div className="bg-page text-ink">
      <Container className="flex flex-col gap-10 py-12 md:py-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-[2rem] leading-[1.2] text-heading md:text-5xl">
            {messages.fitMarket.heroTitle.replace("{n}", String(stats?.storeCount || "-"))}
          </h1>
          <p className="max-w-xl text-balance text-base leading-7 text-title">{messages.fitMarket.heroDescription}</p>
        </div>
        <FitMarketListSection first={first} firstSearch={search} filters={filters} packages={packages} />
      </Container>
    </div>
  );
};

export default FitMarketPage;
