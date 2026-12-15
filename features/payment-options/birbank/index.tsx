import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import PaymentDetailHero from "../components/PaymentDetailHero";
import PaymentHowToSection from "../components/PaymentHowToSection";
import PaymentPlanSection, { PlanNote } from "../components/PaymentPlanSection";
import PaymentStatsBar from "../components/PaymentStatsBar";
import PaymentTermsSection from "../components/PaymentTermsSection";

const CARD_ICON_BASE = "/icons/abb-detail";
const ICON_BASE = "/icons/birbank-detail";
const NOTE_ICONS = ["tick-circle.svg", "empty-wallet.svg"];
const ITEM_ICONS = ["profile.svg", "briefcase.svg", "clock.svg", "personalcard.svg"];

const BirbankDetailPage = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.paymentOptions.birbankDetail;

  return (
    <div className="bg-page text-ink">
      <PaymentDetailHero
        ellipseSrc="/images/payment-options/birbank-hero.webp"
        title={t.heroTitle}
        backLabel={t.back}
        backHref={addLocaleToPathname("/payment-options", locale)}
      />
      <PaymentStatsBar
        cardsValue={t.cardsValue}
        cardsLabel={t.cardsLabel}
        iconBase={CARD_ICON_BASE}
        flashValue={t.flashValue}
        flashLabel={t.flashLabel}
      />
      <PaymentHowToSection
        howTitle={t.howTitle}
        howDescription={t.howDescription}
        steps={t.steps}
        iconBase={CARD_ICON_BASE}
      />
      <PaymentTermsSection
        termsTitle={t.termsTitle}
        termsDescription={t.termsDescription}
        periodColumn={t.periodColumn}
        commissionColumn={t.commissionColumn}
        rows={t.rows}
        nested
      />
      <PaymentPlanSection
        title={t.planTitle}
        description={t.planDescription}
        facts={t.planFacts}
        notes={t.planNotes.map((text, index) => ({
          icon: `${ICON_BASE}/${NOTE_ICONS[index]}`,
          text,
        }))}
        listTitle={t.planListTitle}
      >
        {t.planItems.map((text, index) => (
          <PlanNote key={text} icon={`${ICON_BASE}/${ITEM_ICONS[index]}`} text={text} />
        ))}
      </PaymentPlanSection>
    </div>
  );
};

export default BirbankDetailPage;
