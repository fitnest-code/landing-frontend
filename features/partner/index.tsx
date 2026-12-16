import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BarbellIcon,
  ChartLineUpIcon,
  CheckCircleIcon,
  DeviceMobileIcon,
  MapPinIcon,
  QrCodeIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/ssr";
import Container from "@/components/common/Container";
import { Reveal } from "@/components/animation";
import SectionHeading from "@/features/home/components/SectionHeading";
import { gymImageSrc, getAllLandingStoresServer, getLandingStatsServer, storeImageSrc } from "@/lib/api/landing";
import { getAllLandingGymsV2Server, getLandingGymLogosServer } from "@/lib/api/landing-v2";
import { addLocaleToPathname, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import { withGymCount } from "@/lib/i18n/with-gym-count";
import { cn } from "@/lib/utils";
import PartnerLogoSlider from "./PartnerLogoSlider";
import PartnerMap from "./PartnerMap";
import type { MapPartner } from "./map-cities";

/** Picture and icons of each reason, in the order of the texts. */
const REASON_VISUALS = [
  { image: "/images/coach-banner.jpg", icons: [DeviceMobileIcon, MapPinIcon, UsersThreeIcon] },
  { image: "/images/home/why-scan-to-enter.webp", icons: [QrCodeIcon, CheckCircleIcon, ShieldCheckIcon] },
  { image: "/images/coach-about-hero.webp", icons: [BarbellIcon, ReceiptIcon, ChartLineUpIcon] },
];

const BUTTON =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan";

const PartnerPage = async ({ locale }: { locale: Locale }) => {
  const { messages } = await getMessages(locale);
  const t = messages.partner;
  const [gyms, stores, logos, stats] = await Promise.all([
    getAllLandingGymsV2Server(locale),
    getAllLandingStoresServer(locale),
    getLandingGymLogosServer(48),
    getLandingStatsServer(locale),
  ]);
  const applyHref = `${addLocaleToPathname("/contact", locale)}?for=partner`;
  const gymsHref = addLocaleToPathname("/fitness-centers", locale);
  const partners: MapPartner[] = [
    ...gyms.map((gym) => ({
      id: `gym-${gym.gymId}`,
      name: gym.name,
      city: gym.city,
      imageUrl: gymImageSrc(gym.coverImageUrl),
      href: `${gymsHref}/${gym.gymId}`,
      latitude: gym.latitude,
      longitude: gym.longitude,
    })),
    ...stores.map((store) => ({
      id: `store-${store.storeId}`,
      name: store.name,
      city: store.city,
      imageUrl: storeImageSrc(store.coverImageUrl),
      href: addLocaleToPathname("/fit-market", locale),
      latitude: store.latitude,
      longitude: store.longitude,
    })),
  ];
  const uniqueLogos = [...new Map(logos.map((logo) => [logo.logoUrl, logo])).values()];

  return (
    <div className="overflow-x-clip bg-page text-ink">
      <section className="relative">
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(160deg,#011729_0%,#0a2a47_55%,#14527a_100%)] [clip-path:polygon(0_0,100%_0,100%_100%,0_calc(100%-5vw))]"
        />
        <Container className="relative flex flex-col items-center pt-14 pb-24 md:pt-20 md:pb-28">
          <SectionHeading
            centered
            titleAs="h1"
            title={t.title}
            description={t.description}
            titleClassName="text-white"
            descriptionClassName="text-white/75"
          />
          <div className="mt-8 w-[calc(100%+2.5rem)] max-w-[1000px] md:w-full">
            <PartnerMap partners={partners} />
          </div>
        </Container>
        <a
          href="#partner-why"
          aria-label={t.whyTitle}
          className="absolute bottom-[2.5vw] left-1/2 grid size-14 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full bg-white text-brand-navy shadow-lg shadow-black/20 transition-colors hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
        >
          <ArrowDownIcon aria-hidden weight="bold" size={20} />
        </a>
      </section>

      {uniqueLogos.length > 0 && (
        <section className="flex flex-col items-center gap-10 pt-section">
          <Container>
            <SectionHeading centered title={withGymCount(messages.home.trustedBy, stats?.gymCount)} />
          </Container>
          <div className="w-full">
            <PartnerLogoSlider logos={uniqueLogos} />
          </div>
          <Link href={applyHref} className={cn(BUTTON, "border border-ink/15 text-ink hover:border-cyan hover:bg-cyan/10")}>
            {t.heroCta}
            <ArrowUpRightIcon aria-hidden weight="bold" size={16} />
          </Link>
        </section>
      )}

      <section id="partner-why" className="scroll-mt-20 py-section">
        <Container className="flex flex-col gap-14 md:gap-20">
          <SectionHeading centered title={t.whyTitle} />
          {t.reasons.map((reason, index) => {
            const { image, icons } = REASON_VISUALS[index % REASON_VISUALS.length];
            const flipped = index % 2 === 1;
            return (
              <div key={reason.title} className="grid items-center gap-7 md:grid-cols-2 md:gap-16 lg:gap-24">
                <div className={cn("flex flex-col gap-4", flipped && "md:order-2")}>
                  <h3 className="font-manrope text-2xl leading-tight font-extrabold text-balance text-heading md:text-4xl">
                    {reason.title}
                  </h3>
                  <p className="max-w-md text-base leading-7 text-title md:text-lg">{reason.text}</p>
                </div>
                <Reveal variant="scale" className="relative aspect-[3/2] overflow-hidden rounded-3xl">
                  <Image src={image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  <div aria-hidden className="absolute inset-y-0 left-5 flex flex-col justify-center gap-4 md:left-7">
                    {icons.map((Icon, step) => (
                      <span
                        key={step}
                        className={cn(
                          "grid size-11 place-items-center rounded-xl text-brand-navy shadow-lg shadow-black/25 md:size-12",
                          ["bg-white", "translate-x-5 bg-[#a5f3f3]", "translate-x-10 bg-cyan"][step],
                        )}
                      >
                        <Icon size={24} />
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
            );
          })}
        </Container>
      </section>

    </div>
  );
};

export default PartnerPage;
