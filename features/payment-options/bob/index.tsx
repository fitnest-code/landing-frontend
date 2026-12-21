import { getMessages } from "@/lib/i18n/server";
import PaymentCardSection from "../components/PaymentCardSection";
import PaymentDetailPage from "../components/PaymentDetailPage";

const BobDetailPage = async () => {
  const { messages } = await getMessages();
  const t = messages.paymentOptions.bobDetail;

  return (
    <PaymentDetailPage id="bob">
      <PaymentCardSection
        title={t.howTitle}
        description={t.howDescription}
        steps={t.steps}
        calculator={{
          title: t.termsTitle,
          description: t.termsDescription,
          termLabel: t.periodColumn,
          commissionLabel: t.commissionColumn,
          months: [1, 3, 6, 12],
          background: "bg-[linear-gradient(160deg,#0270b8,#004e96)]",
        }}
      />
    </PaymentDetailPage>
  );
};

export default BobDetailPage;
