import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import Container from "@/components/common/Container";
import {
  getHomeStoresServer,
  storeImageSrc,
} from "@/lib/api/landing";
import CtaLink from "../components/CtaLink";
import SectionHeading from "../components/SectionHeading";
import StoreSlider, { type StoreSlide } from "../components/StoreSlider";

const FALLBACK_IMAGES = [
  "/images/home/store-protein.webp",
  "/images/home/store-clothes.webp",
  "/images/home/store-gear.svg",
];

const FitStoreSection = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.home;
  const apiItems = await getHomeStoresServer(locale);
  const items: StoreSlide[] =
    apiItems.length > 0
      ? apiItems.map((item) => ({
          key: String(item.storeId),
          name: item.name,
          subtitle: item.city ?? item.addressText ?? "",
          badge: item.discounts[0]?.replace(/^(?=\d+%$)/, "-"),
          image: storeImageSrc(item.coverImageUrl),
          href: item.socialUrl?.trim() || addLocaleToPathname("/fit-market", locale),
          external: Boolean(item.socialUrl?.trim()),
        }))
      : t.storeItems.map((item, index) => ({
          key: item.title,
          name: item.title,
          subtitle: item.subtitle,
          image: FALLBACK_IMAGES[index] ?? FALLBACK_IMAGES[0],
          href: addLocaleToPathname("/fit-market", locale),
          external: false,
        }));

  return (
    <section className="bg-page py-section">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col items-center gap-6">
          <SectionHeading centered title={t.storeHeading} />
          <CtaLink href={addLocaleToPathname("/fit-market", locale)}>{t.storeCta}</CtaLink>
        </div>
        <StoreSlider stores={items} />
      </Container>
    </section>
  );
};

export default FitStoreSection;
