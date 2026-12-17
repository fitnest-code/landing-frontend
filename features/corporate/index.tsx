import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRightIcon,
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
const NAVY = "bg-[linear-gradient(140deg,#14426a,#0a2a47_50%,#011729)] text-white";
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
  { src: "/images/home/why-scan-partner.webp", focus: "object-[16%_60%]" },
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
        <div className={cn(PANEL, "flex flex-col gap-10 bg-brand-navy p-6 pt-12 text-white md:p-10 lg:min-h-[clamp(560px,46vw,740px)] lg:justify-between xl:p-14")}>
          <Image src="/images/coach-about-hero.webp" alt="" fill preload sizes="100vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(100deg,rgb(1_23_41/0.92),rgb(10_42_71/0.55)_60%,rgb(1_23_41/0.75)),linear-gradient(rgb(1_23_41/0.7),transparent_45%)]" />

          <div className={cn("relative flex flex-col gap-8 max-lg:order-2 lg:flex-row lg:items-start lg:justify-between", ENTER)}>
            {gymCount > 0 && (
              <div className="flex items-center gap-5">
                <p className="text-7xl leading-none font-medium text-cyan md:text-8xl">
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
            <p className="max-w-md text-xl leading-8 font-medium text-balance lg:text-right lg:text-2xl lg:leading-9">{t.description}</p>
          </div>

          <div className={cn("relative flex flex-col gap-8 max-lg:order-1 lg:flex-row lg:items-end lg:justify-between", ENTER)}>
            <h1 className="text-4xl leading-[1.2] font-medium sm:text-5xl xl:text-7xl xl:leading-[1.15]">
              {titleStart}
              <br />
              {titleEnd}
            </h1>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href="#corporate-how" className={cn(BUTTON, "border border-white/30 bg-white/15 backdrop-blur-md hover:bg-white/25")}>
                {t.howTitle}
              </a>
              <a href="#corporate-offer" className={cn(BUTTON, "bg-cyan text-brand hover:bg-[#5cebeb]")}>
                {t.submit}
                <ArrowUpRightIcon aria-hidden weight="bold" size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-section">
        <Container className="flex flex-col gap-10 md:gap-14">
          <SectionHeading centered title={t.whyTitle} description={t.whyText} />

          <Stagger variant="drop" delay={0.15} className="grid gap-5 lg:grid-cols-[2fr_3fr]" itemClassName="grid">
            <div className={cn(PANEL, NAVY, "flex min-h-[30rem] flex-col items-start p-7 md:p-9")}>
              <Image
                src="/images/fitnest-3d.webp"
                alt=""
                width={974}
                height={977}
                sizes="11rem"
                className="absolute top-12 -right-6 w-36 rotate-12 md:top-10 md:right-2 md:w-44"
              />
              <h3 className="relative text-lg leading-7 text-white/85">{t.citiesText}</h3>
              {cities.length > 0 && (
                <p className="mt-1 text-8xl leading-none font-medium text-cyan md:text-9xl">
                  <NumberTicker value={cities.length} className="proportional-nums" />
                </p>
              )}
              <Stagger variant="drop" delay={0.12} className="relative my-6 w-full" itemClassName="h-auto">
                {cityRows.map((city) => (
                  <p key={city.name} className="flex items-center justify-between border-b border-white/15 py-3 text-xl font-medium">
                    {city.name}
                    <span className="flex items-center gap-2 text-cyan">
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

      <section className="px-(--fn-edge) pt-section">
        <div className={cn(PANEL, "grid items-center gap-10 bg-[repeating-linear-gradient(90deg,rgb(0_219_219/0.16)_0,transparent_7%,rgb(1_23_41/0.35)_8.33%),radial-gradient(60%_90%_at_35%_60%,#14527a,#0a2a47_60%,#011729)] p-3 pt-12 md:p-8 lg:grid-cols-2 lg:gap-16 lg:p-14")}>
          <div className="flex flex-col gap-5 px-3 text-white md:px-0">
            <h2 className="text-3xl leading-tight font-medium text-balance md:text-5xl md:leading-[1.15]">{t.ctaTitle}</h2>
            <p className="max-w-md text-base leading-7 text-white/80 md:text-lg">{t.ctaText}</p>
          </div>
          {/* The dark theme's form in both themes: a white box was too bright on this panel. */}
          <div className="dark [--color-border-muted:rgb(255_255_255/0.16)] [--color-button:#00dbdb] [--color-ink:#fff] [--color-page:#14426a] [--color-surface:#0b2b45] [--color-title:rgb(255_255_255/0.75)]">
            <CorporateForm className="bg-white/10 shadow-2xl shadow-black/30 backdrop-blur-xl" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CorporatePage;
