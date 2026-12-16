import Container from "@/components/common/Container";
import QuestionList from "@/components/common/QuestionList";
import { getMessages } from "@/lib/i18n/server";
import type { LandingGoal } from "@/lib/api/landing";
import BmiCalculator from "./components/BmiCalculator";
import BmiLimits from "./components/BmiLimits";
import BmiMeaning from "./components/BmiMeaning";

interface BmiPageProps {
  initialGoals?: LandingGoal[];
  initialLocale?: string;
}

const BmiPage = async ({ initialGoals, initialLocale }: BmiPageProps) => {
  const { messages } = await getMessages();
  const t = messages.bmi;

  return (
    <div className="overflow-x-clip bg-page text-ink">
      <Container className="flex flex-col gap-10 pt-12 pb-section md:pt-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-[2rem] leading-[1.2] text-heading md:text-5xl">{t.heroTitle}</h1>
          <p className="max-w-xl text-base leading-7 text-balance text-title">{t.heroDescription}</p>
        </div>
        {/* One width for all parts, so their edges line up. */}
        <div className="mx-auto w-full max-w-6xl">
          <BmiCalculator initialGoals={initialGoals} initialLocale={initialLocale}>
            <BmiMeaning />
            <BmiLimits />
          </BmiCalculator>
          <section className="flex flex-col gap-12 pt-section md:gap-16">
            <h2 className="text-center text-[1.75rem] leading-[1.2] font-medium text-balance text-heading md:text-4xl">
              {t.facts}
            </h2>
            <QuestionList items={t.infoItems.map(({ title, description }) => ({ question: title, answer: description }))} />
          </section>
        </div>
      </Container>
    </div>
  );
};

export default BmiPage;
