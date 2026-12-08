import { SealCheckIcon } from "@phosphor-icons/react/ssr";
import { getMessages } from "@/lib/i18n/server";
import Container from "@/components/common/Container";
import { getLandingStatsServer } from "@/lib/api/landing";
import { withGymCount } from "@/lib/i18n/with-gym-count";
import { cn } from "@/lib/utils";
import Reveal, { Stagger } from "../components/Reveal";
import WhyArt from "../components/WhyArt";

const WhySubscribe = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.home;
  const stats = await getLandingStatsServer(locale);
  const arts = [
    { art: "qr", label: t.whyQrButton, confirmed: t.howQrChips[1] },
    { art: "network" },
    { art: "search", label: t.whySearch },
    { art: "activities" },
  ] as const;

  return (
    <section className="overflow-x-clip bg-surface py-16 md:py-24">
      <Container className="flex flex-col gap-10">
        <Reveal
          variant="up"
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
        >
          <div className="flex flex-col items-start gap-4">
            <p className="flex items-center gap-2 rounded-xl bg-cyan px-3 py-1.5 text-sm font-medium text-brand">
              <SealCheckIcon size={16} />
              {t.whyEyebrow}
            </p>
            <h2 className="whitespace-pre-line text-[2rem] leading-[1.2] text-heading md:text-5xl">
              {t.whyHeading}
            </h2>
          </div>
          <p className="text-base leading-7 text-title md:text-lg lg:whitespace-pre-line lg:pb-1 lg:text-right">
            {t.whySubtitle}
          </p>
        </Reveal>

        <Stagger
          className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:[&>*]:col-span-5 lg:[&>*:nth-child(2)]:col-span-7 lg:[&>*:nth-child(3)]:col-span-7"
          delay={0.15}
        >
          {t.whyCards.map((card, index) => {
            const textFirst = arts[index].art === "network";

            return (
              <article
                key={card.title}
                className={cn(
                  "relative flex h-full min-h-80 gap-6 overflow-hidden rounded-3xl border-4 border-surface bg-black/[0.04] p-7 shadow-[0_16px_40px_rgba(2,22,42,0.08)] dark:border-white/5 dark:bg-white/5",
                  textFirst ? "flex-col md:flex-row" : "flex-col-reverse",
                )}
              >
                <div className={cn("flex max-w-md flex-col gap-2", textFirst && "md:max-w-64")}>
                  <h3 className="text-2xl text-heading">{withGymCount(card.title, stats?.gymCount)}</h3>
                  <p className="text-base leading-6 text-title">{card.desc}</p>
                </div>
                <div className="flex-1">
                  <WhyArt {...arts[index]} />
                </div>
              </article>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
};

export default WhySubscribe;
