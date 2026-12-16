import Container from "@/components/common/Container";
import QuestionList from "@/components/common/QuestionList";
import SectionHeading from "@/features/home/components/SectionHeading";
import { getMessages } from "@/lib/i18n/server";
import PaymentDetailPage from "../components/PaymentDetailPage";
import CoinConverter from "./CoinConverter";

const CoinDetailPage = async () => {
  const { messages } = await getMessages();
  const t = messages.paymentOptions.coinDetail;

  return (
    <PaymentDetailPage id="coin">
      <section className="pt-section">
        <Container className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <CoinConverter title={t.calcTitle} description={t.calcDescription} />
          <dl className="flex flex-col divide-y divide-border-muted rounded-3xl border border-border-muted bg-surface px-6 md:px-10">
            {t.facts.map((fact) => (
              <div key={fact.value} className="flex flex-1 flex-col-reverse justify-center gap-1 py-7">
                <dt className="text-base leading-6 text-desc-2 dark:text-title">{fact.label}</dt>
                <dd className="text-3xl font-medium text-heading">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <section className="pt-section">
        <Container>
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-10">
            <SectionHeading title={t.rulesTitle} centered />
            <QuestionList
              items={t.sections.map((section) => ({ question: section.title, answer: section.body }))}
            />
          </div>
        </Container>
      </section>
    </PaymentDetailPage>
  );
};

export default CoinDetailPage;
