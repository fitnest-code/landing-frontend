import Image from "next/image";
import Container from "@/components/common/Container";
import { Reveal } from "@/components/animation";
import SectionHeading from "@/features/home/components/SectionHeading";
import { getLandingStatsServer } from "@/lib/api/landing";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import { withGymCount } from "@/lib/i18n/with-gym-count";
import CorporateForm from "./CorporateForm";

/** Picture of each benefit, in the order of the texts. */
const BENEFIT_IMAGES = ["/images/startChanging.jpg", "/images/mesqZaliSecHeroImg.jpg"];

const CorporatePage = async ({ locale }: { locale: Locale }) => {
  const [{ messages }, stats] = await Promise.all([getMessages(locale), getLandingStatsServer(locale)]);
  const t = messages.corporate;

  return (
    <div className="overflow-x-clip bg-page pb-section text-ink">
      <section className="px-3 pt-3 md:px-5">
        <div className="grid items-center gap-10 rounded-3xl bg-[linear-gradient(120deg,#011729,#0a2a47_55%,#14426a)] p-3 pt-12 md:p-8 lg:grid-cols-2 lg:gap-16 lg:p-12 xl:pl-16">
          <div className="flex flex-col gap-6 px-3 text-white md:px-0">
            <h1 className="text-[2rem] leading-[1.15] font-medium text-balance md:text-5xl xl:text-6xl">
              {t.title.replace("\n", " ")}
            </h1>
            <p className="max-w-lg text-base leading-7 text-pretty text-white/80 md:text-lg">
              {withGymCount(t.description, stats?.gymCount)}
            </p>
          </div>
          <CorporateForm />
        </div>
      </section>

      <section className="pt-section">
        <Container className="flex flex-col gap-10 md:gap-14">
          <SectionHeading centered title={t.benefitsTitle} />
          <ul className="grid gap-10 md:grid-cols-2 md:gap-6">
            {t.benefits.map((benefit, index) => (
              <li key={benefit.title} className="flex flex-col gap-5">
                <Reveal variant="scale" className="relative aspect-[3/2] overflow-hidden rounded-3xl">
                  <Image src={BENEFIT_IMAGES[index % BENEFIT_IMAGES.length]} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </Reveal>
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-medium text-heading">{benefit.title}</h3>
                  <p className="max-w-[52ch] text-base leading-7 text-desc-2 dark:text-title">{benefit.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pt-section">
        <Container className="flex flex-col gap-10 md:gap-14">
          <SectionHeading centered title={t.howTitle} />
          <ol className="grid gap-8 md:grid-cols-3">
            {t.steps.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-3 border-t border-border-muted pt-6">
                <span aria-hidden className="text-5xl font-medium text-turquoise">{index + 1}</span>
                <h3 className="text-xl font-medium text-heading">{step.title}</h3>
                <p className="text-base leading-7 text-desc-2 dark:text-title">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </div>
  );
};

export default CorporatePage;
