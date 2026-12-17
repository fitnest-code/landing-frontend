import { getMessages } from "@/lib/i18n/server";
import PaymentCardSection from "../components/PaymentCardSection";
import PaymentDetailPage from "../components/PaymentDetailPage";
import PaymentPlanSection from "../components/PaymentPlanSection";

const BirbankDetailPage = async () => {
  const { messages } = await getMessages();
  const t = messages.paymentOptions.birbankDetail;

  return (
    <PaymentDetailPage id="birbank">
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
          background: "bg-[linear-gradient(160deg,#b80235,#7d0027)]",
        }}
      />
      <PaymentPlanSection
        image="/images/hemreylik/slide-birbank-bol-ode.webp"
        background="bg-[#440d54]"
        title={t.planTitle}
        description={t.planDescription}
        facts={t.planFacts}
        notes={t.planNotes}
        listTitle={t.planListTitle}
        items={t.planItems.map((title) => ({ title }))}
      />
    </PaymentDetailPage>
  );
};

export default BirbankDetailPage;
