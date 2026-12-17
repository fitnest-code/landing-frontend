import Image from "next/image";
import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import Container from "@/components/common/Container";
import { Reveal } from "@/components/animation";
import SectionHeading from "@/features/home/components/SectionHeading";
import { getLandingGyms, getLandingLogos, getLandingStats, getLandingStores } from "@/lib/api/landing-server";
import { addLocaleToPathname, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import { withGymCount } from "@/lib/i18n/with-gym-count";
import { cn } from "@/lib/utils";
import PartnerForm from "./PartnerForm";
import PartnerLogoSlider from "./PartnerLogoSlider";
import PartnerMap from "./PartnerMap";
import { groupByCity, type MapPartner } from "./map-cities";
import { storeLogos } from "./store-logos";

/** Picture of each reason, in the order of the texts. */
const REASON_IMAGES = ["/images/partner/group-training.webp", "/images/partner/handshake.webp", "/images/partner/analytics.webp"];

const PartnerPage = async ({ locale }: { locale: Locale }) => {
  const { messages } = await getMessages(locale);
  const t = messages.partner;
  const [gyms, stores, logos, stats] = await Promise.all([
    getLandingGyms(locale),
    getLandingStores(),
    getLandingLogos(),
    getLandingStats(),
  ]);
  const gymsHref = addLocaleToPathname("/fitness-centers", locale);
  const partners: MapPartner[] = [
    ...gyms.map((gym) => ({
      id: `gym-${gym.gymId}`,
      name: gym.name,
      city: gym.city,
      imageUrl: gym.coverImageUrl,
      href: `${gymsHref}/${gym.gymId}`,
      latitude: gym.latitude,
      longitude: gym.longitude,
    })),
    ...stores.map((store) => ({
      id: `store-${store.storeId}`,
      isStore: true,
      name: store.name,
      city: store.city,
      imageUrl: store.coverImageUrl,
      href: addLocaleToPathname("/fit-market", locale),
      latitude: store.latitude,
      longitude: store.longitude,
    })),
  ];
  const uniqueLogos = [...new Map(logos.map((logo) => [logo.logoUrl, logo])).values()];
  const shops = storeLogos(stores);
  // Stores are few: spread them evenly between the gyms.
  const step = Math.max(1, Math.ceil(uniqueLogos.length / (shops.length || 1)));
  const partnerLogos = [
    ...uniqueLogos.flatMap((logo, index) => [
      logo,
      ...(index % step === step - 1 ? shops.slice((index + 1) / step - 1, (index + 1) / step) : []),
    ]),
    ...shops.slice(Math.floor(uniqueLogos.length / step)),
  ];
  const gymCount = stats?.gymCount || gyms.length;

  return (
    <div className="overflow-x-clip bg-page text-ink">
      {/* The map glows on navy in both themes. */}
      <section className="relative -mt-[var(--fn-navbar-height,5.5rem)]">
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(160deg,#011729_0%,#0a2a47_55%,#14527a_100%)] [clip-path:polygon(0_0,100%_0,100%_100%,0_calc(100%-5vw))]"
        />
        <Container className="relative flex flex-col items-center pt-[calc(var(--fn-navbar-height,5.5rem)+3.5rem)] pb-24 md:pt-[calc(var(--fn-navbar-height,5.5rem)+5rem)] md:pb-28">
          <SectionHeading
            centered
            titleAs="h1"
            title={t.title}
            description={t.description}
            titleClassName="text-white"
            descriptionClassName="text-white/75"
          />
          <div className="mt-8 w-[calc(100%+2*var(--fn-edge))] max-w-[1000px] md:w-full">
            <PartnerMap cities={groupByCity(partners)} />
          </div>
        </Container>
        <a
          href="#partner-why"
          aria-label={t.whyTitle}
          className="absolute bottom-[2.5vw] left-1/2 grid size-14 -translate-x-1/2 translate-y-1/2 place-items-center rounded-xl bg-white text-brand-navy shadow-lg shadow-black/20 transition-colors hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
        >
          <ArrowDownIcon aria-hidden weight="bold" size={20} />
        </a>
      </section>

      {partnerLogos.length > 0 && (
        <section className="flex flex-col items-center gap-10 pt-section">
          <Container>
            <SectionHeading centered title={withGymCount(messages.home.trustedBy, gymCount + stores.length)} />
          </Container>
          <div className="w-full">
            <PartnerLogoSlider logos={partnerLogos} />
          </div>
        </section>
      )}

      <section id="partner-apply" className="scroll-mt-20 pt-section">
        <Container>
          {/* Not cut at its edges: the list of activities opens over them. */}
          <div className="grid gap-3 rounded-3xl border border-border-muted bg-surface p-3 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl max-lg:hidden">
              <Image src="/images/light/partner-meeting.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 1px" className="object-cover object-[85%_50%] dark:hidden" />
              <Image src="/images/dark/partner-meeting.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 1px" className="hidden object-cover dark:block" />
            </div>
            <div className="p-3 sm:p-6 lg:py-10 xl:px-10">
              <PartnerForm />
            </div>
          </div>
        </Container>
      </section>

      <section id="partner-why" className="scroll-mt-20 py-section">
        <Container className="flex flex-col gap-14 md:gap-20">
          <SectionHeading centered title={t.whyTitle} />
          {t.reasons.map((reason, index) => {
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
                  <Image src={REASON_IMAGES[index % REASON_IMAGES.length]} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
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
