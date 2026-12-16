import Container from "@/components/common/Container";
import { getSubscriptionPackagesServerCached } from "@/features/offers/api/subscription-packages";
import SectionHeading from "@/features/home/components/SectionHeading";
import { getMessages } from "@/lib/i18n/server";
import InstallmentCalculator from "./InstallmentCalculator";

type PaymentCardSectionProps = {
  title: string;
  description: string;
  steps: { title: string; description: string }[];
  calculator: Omit<Parameters<typeof InstallmentCalculator>[0], "packages">;
};

/** How to pay with a card, next to what it costs per month. */
const PaymentCardSection = async ({ title, description, steps, calculator }: PaymentCardSectionProps) => {
  const { locale } = await getMessages();
  // Without prices the calculator still shows the terms.
  const packages = await getSubscriptionPackagesServerCached(locale).then(
    (response) => response.items,
    () => [],
  );

  return (
    <section className="pt-section">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
        <div className="flex flex-col gap-10">
          <SectionHeading title={title} description={description} />
          <ol className="flex flex-col">
            {steps.map((step, index) => (
              <li key={step.title} className="group relative flex gap-5 pb-8 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-12 bottom-0 left-6 w-px -translate-x-1/2 bg-border-muted group-last:hidden"
                />
                <span
                  aria-hidden
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-lg font-medium text-white dark:bg-white/10"
                >
                  {index + 1}
                </span>
                <div className="flex flex-col gap-1 pt-2.5">
                  <h3 className="text-xl font-medium text-heading">{step.title}</h3>
                  <p className="text-base leading-7 text-desc-2 dark:text-title">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <InstallmentCalculator {...calculator} packages={packages} />
      </Container>
    </section>
  );
};

export default PaymentCardSection;
