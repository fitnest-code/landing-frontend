import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import PaymentDetailHero from "../components/PaymentDetailHero";
import PaymentHowToSection from "../components/PaymentHowToSection";
import PaymentPlanSection from "../components/PaymentPlanSection";
import PaymentStatsBar from "../components/PaymentStatsBar";
import PaymentTermsSection from "../components/PaymentTermsSection";

const ICON_BASE = "/icons/abb-detail";

const AbbDetailPage = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.paymentOptions.abbDetail;
  const backHref = addLocaleToPathname("/payment-options", locale);

  return (
    <div className="bg-page text-ink">
      <PaymentDetailHero
        ellipseSrc="/images/payment-options/abb-hero.webp"
        title={t.heroTitle}
        backLabel={t.back}
        backHref={backHref}
      />
      <PaymentStatsBar
        cardsValue={t.cardsValue}
        cardsLabel={t.cardsLabel}
        iconBase={ICON_BASE}
      />
      <PaymentHowToSection
        howTitle={t.howTitle}
        howDescription={t.howDescription}
        steps={t.steps}
        iconBase={ICON_BASE}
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
        notes={t.planNotes.map((text) => ({
          icon: "/icons/birbank-detail/tick-circle.svg",
          text,
        }))}
        listTitle={t.planListTitle}
      >
        {t.planItems.map((item) => (
          <li key={item.title} className="flex items-center gap-3">
            <div className="flex size-[46px] shrink-0 items-center justify-center rounded-[13px] bg-cyan/15">
              <img src={`${ICON_BASE}/calendar.svg`} alt="" width={24} height={24} />
            </div>
            <div className="text-base leading-6">
              <p className="font-bold text-ink">{item.title}</p>
              <p className="text-title">{item.description}</p>
            </div>
          </li>
        ))}
      </PaymentPlanSection>
    </div>
  );
};

export default AbbDetailPage;
