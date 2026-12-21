import Container from "@/components/common/Container";
import AppDownload from "@/features/home/components/AppDownload";
import SectionHeading from "@/features/home/components/SectionHeading";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import PaymentMethodCard from "./components/PaymentMethodCard";
import { methodTexts, PAYMENT_METHODS } from "./methods";

const PaymentOptionsPage = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.paymentOptions;
  const facts = [
    { value: t.zeroPercent, label: t.commission },
    { value: t.upTo12Months, label: t.installment },
  ];

  return (
    <div className="bg-page pt-12 pb-section text-ink md:pt-16">
      <Container className="flex flex-col gap-12 md:gap-16">
        <SectionHeading title={t.eyebrow} description={t.listDescription} titleAs="h1" centered />
        <div className="flex flex-col gap-5 lg:gap-10">
          {PAYMENT_METHODS.map((method, index) => (
            <PaymentMethodCard
              key={method.id}
              index={index}
              href={addLocaleToPathname(`/payment-options/${method.id}`, locale)}
              image={method.banner}
              {...methodTexts(t, method.id)}
              facts={method.id === "coin" ? undefined : facts}
              ctaLabel={t.learnMore}
              dark={method.id === "coin"}
            />
          ))}
        </div>
        <AppDownload />
      </Container>
    </div>
  );
};

export default PaymentOptionsPage;
