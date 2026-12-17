import Container from "@/components/common/Container";
import { getLandingPackages } from "@/lib/api/landing-server";
import SectionHeading from "@/features/home/components/SectionHeading";
import { getMessages } from "@/lib/i18n/server";
import InstallmentCalculator from "./InstallmentCalculator";

type PaymentCardSectionProps = {
  title: string;
  description: string;
  steps: { title: string; description: string }[];
  calculator: Omit<Parameters<typeof InstallmentCalculator>[0], "packages">;
};

/** What a plan costs per month with the bank's card, then how to pay with it. */
const PaymentCardSection = async ({ title, description, steps, calculator }: PaymentCardSectionProps) => {
  const { messages, locale } = await getMessages();
  const t = messages.paymentOptions;
  // Without prices the calculator still shows the terms.
  const packages = await getLandingPackages(locale);

  return (
    <section className="pt-section">
      <Container className="flex flex-col gap-12 md:gap-16">
        <SectionHeading centered title={title} description={description} />
        <InstallmentCalculator {...calculator} packages={packages} />
        <div className="flex flex-col gap-10 pt-8 md:gap-14 md:pt-16">
          <SectionHeading centered title={t.stepsTitle} description={t.stepsDescription} />
          <ol className="grid gap-8 md:grid-cols-3 md:gap-5">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5 md:flex-col md:items-center md:text-center">
                <span
                  aria-hidden
                  className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand text-lg font-medium text-white dark:bg-white/10"
                >
                  {index + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-medium text-heading">{step.title}</h3>
                  <p className="max-w-xs text-base leading-7 text-pretty text-desc-2 dark:text-title">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};

export default PaymentCardSection;
