import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getLandingStats } from "@/lib/api/landing-server";
import { resolveGymCount, withGymCount } from "@/lib/i18n/with-gym-count";
import HeroVideo from "../components/HeroVideo";

const HeroSection = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.home;
  const stats = await getLandingStats();
  // Fallbacks are the static figures the page copy uses. Trainers has none, so it shows a dash.
  const counts = [
    { value: stats?.trainerCount ?? "-", label: t.heroTrainers },
    { value: resolveGymCount(stats?.gymCount), label: t.heroGyms },
    { value: stats?.platinumGymCount || t.stats[1]?.value, label: t.heroPlatinum },
    { value: stats?.packageCount || t.stats[3]?.value, label: t.heroPlans },
  ];

  return (
    <section className="-mt-[var(--fn-navbar-height,5.5rem)] bg-page px-(--fn-edge) py-3 md:py-5">
      <div className="relative isolate flex min-h-[calc(100svh-2.5rem)] flex-col justify-between gap-12 overflow-hidden rounded-3xl bg-slate-900 px-5 pt-32 pb-10 text-white md:px-10 md:pt-40 md:pb-14 xl:px-16">
        <HeroVideo pauseLabel={t.heroPause} playLabel={t.heroPlay} />
        {/* Shade only where text sits (left, header, counts) so the photo keeps its colours. */}
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/70 via-slate-950/30 to-transparent dark:from-slate-950/80 dark:via-slate-950/35" />
        <div className="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-slate-950/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-linear-to-t from-slate-950/70 to-transparent" />

        <div className="flex max-w-3xl flex-col gap-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-1000">
          <h1 className="text-[2rem] max-[359px]:text-[1.625rem] font-medium uppercase leading-[1.1] text-balance md:text-6xl xl:text-7xl">
            {t.heroLine1Before} {t.heroLine1Accent}.
            <span className="block">{t.heroLine2}</span>
            <span className="block">{t.heroLine3}</span>
          </h1>
          <p className="max-w-md text-base leading-7 text-white/90">
            {withGymCount(t.heroDescription, stats?.gymCount)}
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-3">
            <Link
              href={addLocaleToPathname("/fitness-centers", locale)}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan px-6 py-3 font-semibold text-brand transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.allGyms}
              <ArrowUpRightIcon weight="bold" />
            </Link>
            <Link
              href={`${addLocaleToPathname("/", locale)}#plans`}
              className="rounded-xl border border-white/70 px-6 py-3 font-semibold transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.viewPackages}
            </Link>
          </div>

          <dl className="grid grid-cols-2 gap-y-6 divide-white/40 sm:flex sm:divide-x">
            {counts.map((item) => (
              <div
                key={item.label}
                className="flex flex-col-reverse justify-end gap-2 pr-4 sm:px-5 sm:first:pl-0 sm:last:pr-0 xl:px-8"
              >
                <dt className="text-sm leading-snug md:text-base">{item.label}</dt>
                <dd className="text-4xl font-light leading-none md:text-6xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
