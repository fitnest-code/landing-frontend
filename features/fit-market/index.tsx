import Container from "@/components/common/Container";
import { getAllLandingStoresServer } from "@/lib/api/landing";
import { getMessages } from "@/lib/i18n/server";
import FitMarketListSection from "./sections/FitMarketListSection";

const FitMarketPage = async () => {
  const { locale, messages } = await getMessages();
  const stores = await getAllLandingStoresServer(locale);

  return (
    <div className="bg-page text-ink">
      <Container className="flex flex-col gap-10 py-12 md:py-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-[2rem] leading-[1.2] text-heading md:text-5xl">
            {messages.fitMarket.heroTitle.replace("{n}", String(stores.length || "-"))}
          </h1>
          <p className="max-w-xl text-balance text-base leading-7 text-title">{messages.fitMarket.heroDescription}</p>
        </div>
        <FitMarketListSection stores={stores} />
      </Container>
    </div>
  );
};

export default FitMarketPage;
