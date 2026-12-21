import { getMessages } from "@/lib/i18n/server";
import PaymentCardSection from "../components/PaymentCardSection";
import PaymentDetailPage from "../components/PaymentDetailPage";
import PaymentPlanSection from "../components/PaymentPlanSection";

const AbbDetailPage = async () => {
  const { messages } = await getMessages();
  const t = messages.paymentOptions.abbDetail;

  return (
    <PaymentDetailPage id="abb">
      <PaymentCardSection
        title={t.howTitle}
        description={t.howDescription}
        steps={t.steps}
        calculator={{
          title: t.termsTitle,
          description: t.termsDescription,
          termLabel: t.periodColumn,
          commissionLabel: t.commissionColumn,
          months: [3, 6, 12],
          background: "bg-[linear-gradient(160deg,#0046c0,#002a8c)]",
        }}
      />
      <PaymentPlanSection
        image="/images/hemreylik/slide-abb.webp"
        background="bg-[#0041b4]"
        title={t.planTitle}
        description={t.planDescription}
        facts={t.planFacts}
        notes={t.planNotes}
        listTitle={t.planListTitle}
        items={t.planItems}
      />
    </PaymentDetailPage>
  );
};

export default AbbDetailPage;
