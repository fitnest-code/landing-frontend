import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import Container from "@/components/common/Container";
import { getLandingPackages, getLandingStores } from "@/lib/api/landing-server";
import { planDiscounts } from "@/features/fit-market/lib/stores";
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
  const [apiItems, packages] = await Promise.all([getLandingStores(3), getLandingPackages(locale)]);
  const items: StoreSlide[] =
    apiItems.length > 0
      ? apiItems.map((item) => ({
          key: String(item.storeId),
          name: item.name,
          subtitle: item.city ?? item.addressText ?? "",
          discounts: planDiscounts(item, packages),
          image: item.coverImageUrl,
          href: item.socialUrl || addLocaleToPathname("/fit-market", locale),
          external: Boolean(item.socialUrl),
        }))
      : t.storeItems.map((item, index) => ({
          key: item.title,
          name: item.title,
          subtitle: item.subtitle,
          discounts: [],
          image: FALLBACK_IMAGES[index] ?? FALLBACK_IMAGES[0],
          href: addLocaleToPathname("/fit-market", locale),
          external: false,
        }));

  return (
    <section className="bg-page py-section">
      <Container className="flex flex-col gap-12">
        <SectionHeading centered title={t.storeHeading} />
        <StoreSlider stores={items} />
        <CtaLink href={addLocaleToPathname("/fit-market", locale)}>{t.storeCta}</CtaLink>
      </Container>
    </section>
  );
};

export default FitStoreSection;
