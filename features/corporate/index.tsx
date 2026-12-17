import Image from "next/image";
import Link from "next/link";
import {
  BarbellIcon,
  HandshakeIcon,
  HeartbeatIcon,
  MapPinIcon,
  StarIcon,
} from "@phosphor-icons/react/ssr";
import { NumberTicker, Stagger } from "@/components/animation";
import Container from "@/components/common/Container";
import RemoteImage from "@/components/common/RemoteImage";
import SectionHeading from "@/features/home/components/SectionHeading";
import { groupByCity } from "@/features/partner/map-cities";
import { storeLogos } from "@/features/partner/store-logos";
import { getLandingGyms, getLandingLogos, getLandingStats, getLandingStores } from "@/lib/api/landing-server";
import { addLocaleToPathname, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import { cn } from "@/lib/utils";
import CorporateForm from "./CorporateForm";
import LogoCircles from "./LogoCircles";

const PANEL = "relative overflow-hidden rounded-3xl";
const CARD = cn(PANEL, "border border-border-muted bg-surface");
const DOTS = "bg-[radial-gradient(rgb(1_23_41/0.14)_1px,transparent_1.5px)] bg-[length:22px_22px]";
const BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan";

const HERO_LOGOS = 5;
/** As many as LogoCircles has places. */
const LOGO_CIRCLES = 10;
/** The city card keeps its height: the cities after these share one row. */
const CITY_ROWS = 4;
/** The first screen comes in from above, without waiting for scripts. */
const ENTER = "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-12 motion-safe:duration-1000";

const BENEFIT_ICONS = [HeartbeatIcon, StarIcon, MapPinIcon, HandshakeIcon];
/** One for each step: filling in the form, choosing together, the code at the door. */
const STEP_PHOTOS = [
  { src: "/images/corporate/step-apply.webp", focus: "object-[60%_22%]" },
  { src: "/images/corporate/step-choose.webp", focus: "object-[45%_10%]" },
  { src: "/images/corporate/step-scan.webp", focus: "object-[70%_50%]" },
];

const CorporatePage = async ({ locale }: { locale: Locale }) => {
  const [{ messages }, stats, gyms, stores, logos] = await Promise.all([
    getMessages(locale),
    getLandingStats(),
    getLandingGyms(locale),
    getLandingStores(),
    getLandingLogos(),
  ]);
  const t = messages.corporate;
  const gymCount = stats?.gymCount || gyms.length;
  const cities = groupByCity(
    gyms.map(({ gymId, name, city, latitude, longitude }) => ({
      id: gymId, name, city, imageUrl: "", href: "", latitude, longitude,
    })),
  ).sort((a, b) => b.partners.length - a.partners.length);
  const shownCities = cities.length > CITY_ROWS ? cities.slice(0, CITY_ROWS - 1) : cities;
  const cityRows = shownCities.map((city) => ({ name: city.name, gyms: city.partners.length }));
  if (cities.length > shownCities.length) {
    const others = cities.slice(shownCities.length);
    cityRows.push({ name: t.otherCities, gyms: others.reduce((sum, city) => sum + city.partners.length, 0) });
  }
  const shops = storeLogos(stores);
  const partnerLogos = [...new Map([...logos, ...shops].map(({ name, logoUrl }) => [logoUrl, { name, logoUrl }])).values()];
  const hasCircles = partnerLogos.length >= LOGO_CIRCLES;
  const [titleStart, titleEnd] = t.title.split("\n");

  return (
    <div className="overflow-x-clip bg-page pb-section text-ink">
      <section className="px-(--fn-edge) pt-3">
        <div className={cn(PANEL, "grid gap-10 bg-[#e9f1f6] p-3 pt-12 text-heading dark:bg-brand-navy dark:text-white md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-x-12 lg:p-10 xl:p-14")}>
          {/* Lazy, so only the photo of the current theme is downloaded. */}
          <Image src="/images/light/gym.webp" alt="" fill sizes="100vw" className="object-cover dark:hidden" />
          <Image src="/images/coach-about-hero.webp" alt="" fill sizes="100vw" className="hidden object-cover dark:block" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(100deg,rgb(244_248_250/0.95),rgb(244_248_250/0.75)_45%,rgb(244_248_250/0.15)_80%)] dark:hidden" />
          <div aria-hidden className="absolute inset-0 hidden dark:block bg-[linear-gradient(100deg,rgb(1_23_41/0.92),rgb(10_42_71/0.55)_60%,rgb(1_23_41/0.75)),linear-gradient(rgb(1_23_41/0.7),transparent_45%)]" />

          <div className={cn("relative flex flex-col items-start gap-6 max-md:px-3", ENTER)}>
            <h1 className="text-4xl leading-[1.2] font-medium sm:text-5xl xl:text-6xl xl:leading-[1.15]">
              {titleStart}
              <br />
              {titleEnd}
            </h1>
            <p className="max-w-lg text-lg leading-8 text-ink/80 dark:text-white/85 md:text-xl">{t.description}</p>
            <a href="#corporate-how" className={cn(BUTTON, "border border-ink/15 bg-white/60 backdrop-blur-md hover:bg-white dark:border-white/30 dark:bg-white/15 dark:hover:bg-white/25")}>
              {t.howTitle}
            </a>
          </div>

          <div className={cn("relative lg:row-span-2 dark:[--color-border-muted:rgb(255_255_255/0.16)] dark:[--color-button:#00dbdb] dark:[--color-page:#14426a] dark:[--color-surface:#0b2b45] dark:[--color-title:rgb(255_255_255/0.75)]", ENTER)}>
            <CorporateForm className="bg-white/85 shadow-2xl shadow-brand-navy/15 backdrop-blur-xl dark:bg-brand-navy/60 dark:shadow-black/30" />
          </div>

          {gymCount > 0 && (
            <div className={cn("relative flex items-center gap-5 max-md:px-3 max-md:pb-6 lg:self-end", ENTER)}>
              <p className="text-7xl leading-none font-medium text-teal-ink md:text-8xl">
                <NumberTicker value={gymCount} className="proportional-nums" />
              </p>
              <div className="flex flex-col gap-2.5">
                <ul aria-hidden className="flex">
                  {logos.slice(0, HERO_LOGOS).map((logo) => (
                    <li key={logo.gymId} className="relative -ml-2.5 size-10 overflow-hidden rounded-full border-2 border-white bg-white first:ml-0">
                      <RemoteImage src={logo.logoUrl} alt="" fill sizes="40px" className="object-cover" />
                    </li>
                  ))}
                </ul>
                <p className="text-lg leading-6 font-medium">{t.gymsText}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="pt-section">
        <Container className="flex flex-col gap-10 md:gap-14">
          <SectionHeading centered title={t.whyTitle} description={t.whyText} />

          <Stagger variant="drop" delay={0.15} className="grid gap-5 lg:grid-cols-[2fr_3fr]" itemClassName="grid">
            <div className={cn(PANEL, "bg-(image:--fn-panel) text-heading flex min-h-[30rem] flex-col items-start p-7 md:p-9")}>
              <Image
                src="/images/fitnest-3d.webp"
                alt=""
                width={974}
                height={977}
                sizes="11rem"
                className="absolute top-12 -right-6 w-36 rotate-12 md:top-10 md:right-2 md:w-44"
              />
              <h3 className="relative text-lg leading-7 text-ink/80 dark:text-white/85">{t.citiesText}</h3>
              {cities.length > 0 && (
                <p className="mt-1 text-8xl leading-none font-medium text-teal-ink md:text-9xl">
                  <NumberTicker value={cities.length} className="proportional-nums" />
                </p>
              )}
              <Stagger variant="drop" delay={0.12} className="relative my-6 w-full" itemClassName="h-auto">
                {cityRows.map((city) => (
                  <p key={city.name} className="flex items-center justify-between border-b border-ink/10 py-3 dark:border-white/15 text-xl font-medium">
                    {city.name}
                    <span className="flex items-center gap-2 text-teal-ink">
                      <BarbellIcon aria-hidden size={20} />
                      {city.gyms}
                    </span>
                  </p>
                ))}
              </Stagger>
              <Link href={addLocaleToPathname("/fitness-centers", locale)} className={cn(BUTTON, "relative mt-auto bg-white text-brand-navy hover:bg-cyan")}>
                {t.gymsLink}
              </Link>
            </div>
            <div className={cn(PANEL, "min-h-72 md:min-h-[26rem]")}>
              <Image
                src="/images/second.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </Stagger>
        </Container>
      </section>

      <section id="corporate-how" className="scroll-mt-20 pt-section">
        <Container className="flex flex-col gap-10 md:gap-14">
          <SectionHeading centered title={t.howTitle} description={t.howText} />
          <ol className="grid gap-5 lg:grid-cols-3">
            {t.steps.map((step, index) => (
              <li key={step.title} className={cn(PANEL, "flex aspect-[4/5] flex-col justify-end bg-brand-navy p-6 text-white sm:aspect-[2/1] lg:aspect-[4/5] xl:p-8")}>
                <Image
                  src={STEP_PHOTOS[index].src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className={cn("object-cover", STEP_PHOTOS[index].focus)}
                />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-brand-navy via-brand-navy/70 to-transparent" />
                <h3 className="relative text-2xl leading-tight font-medium xl:text-3xl">
                  {index + 1}. {step.title}
                </h3>
                <p className="relative mt-2 text-base leading-7 text-white/85 lg:min-h-14">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="pt-section">
        <Container className="flex flex-col gap-10 md:gap-14">
          <SectionHeading centered title={t.benefitsTitle} />
          <div className={cn("grid gap-5", hasCircles && "xl:grid-cols-[2fr_3fr]")}>
            {hasCircles && (
              <div className={cn(PANEL, DOTS, "mx-auto flex w-full max-w-md items-center bg-[#e9f1f6] p-4 xl:max-w-none")}>
                <LogoCircles logos={partnerLogos} />
              </div>
            )}
            <div className={cn(CARD, "flex flex-col justify-between gap-8 p-4 md:p-6")}>
              <ul className="flex flex-col">
                {t.benefits.map((benefit, index) => {
                  const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
                  return (
                    <li key={benefit.title} className="grid gap-x-6 gap-y-2 border-b border-border-muted py-6 md:grid-cols-[1fr_1.2fr] md:items-center md:px-3">
                      <h3 className="flex items-center gap-4 text-xl font-medium text-heading">
                        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-turquoise/15 text-turquoise">
                          <Icon aria-hidden size={24} />
                        </span>
                        {benefit.title}
                      </h3>
                      <p className="text-base leading-7 text-title">{benefit.text}</p>
                    </li>
                  );
                })}
              </ul>
              {/* Same columns as the rows above, so the texts line up. */}
              <div className="grid gap-x-6 gap-y-3 rounded-2xl bg-cyan p-6 text-brand md:grid-cols-[1fr_1.2fr] md:items-center md:px-3">
                {gymCount > 0 && (
                  <div className="flex items-center gap-4 md:pl-3">
                    <p className="text-5xl leading-none font-medium">
                      <NumberTicker value={gymCount + stores.length} className="proportional-nums" />
                    </p>
                    <p className="text-base md:max-w-[12ch] leading-6 font-medium">{t.networkLabel}</p>
                  </div>
                )}
                <p className={cn("text-base leading-7", gymCount === 0 && "md:col-span-2 md:px-3")}>{t.networkText}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default CorporatePage;
