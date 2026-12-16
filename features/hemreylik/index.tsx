import { CalendarDotsIcon, CoinIcon, ProhibitIcon, SealPercentIcon, UserIcon } from "@phosphor-icons/react/ssr";
import Container from "@/components/common/Container";
import SectionHeading from "@/features/home/components/SectionHeading";
import PaymentDetailHero from "@/features/payment-options/components/PaymentDetailHero";
import { getMessages } from "@/lib/i18n/server";

const RULE_ICONS = [UserIcon, ProhibitIcon, SealPercentIcon, CoinIcon];

const HemreylikPage = async () => {
  const { messages } = await getMessages();
  const t = messages.hemreylik;
  const rules = [
    { ...t.period, Icon: CalendarDotsIcon },
    ...t.rules.map((rule, index) => ({ ...rule, Icon: RULE_ICONS[index] })),
  ];

  return (
    <div className="bg-page text-ink">
      <PaymentDetailHero
        image="/images/hemreylik/banner.webp"
        background="bg-[#02305d]"
        title={t.title}
        description={t.subtitle}
        fullImage
      />
      <section className="py-section">
        <Container className="flex flex-col gap-12">
          <SectionHeading title={t.termsTitle} description={t.termsDescription} centered />
          <ul className="grid gap-5 md:grid-cols-3">
            {t.discounts.map((item) => {
              // "20 % endirim", "20% off", "скидка 20 %": the number is the headline in every language.
              const percent = item.percent.match(/\d+/)?.[0];
              return (
                <li
                  key={item.months}
                  className="flex flex-col gap-10 rounded-3xl bg-[linear-gradient(120deg,#011729,#0a2a47_55%,#14426a)] p-6 text-white md:p-8"
                >
                  <p className="text-lg">
                    {item.months} {messages.home.monthShort}
                  </p>
                  <div className="flex flex-col gap-3">
                    <p className="text-6xl font-medium text-cyan xl:text-7xl">
                      <span aria-hidden>{percent}%</span>
                      <span className="sr-only">{item.percent}</span>
                    </p>
                    <p className="text-base leading-7 text-white/85">{item.price}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {rules.map(({ title, description, Icon }) => (
              <li key={title} className="flex items-center gap-5 border-b border-border-muted py-6">
                <Icon aria-hidden size={28} className="shrink-0 text-heading" />
                <p className="text-base leading-7 text-desc-2 dark:text-title">
                  <span className="block text-lg font-medium text-heading">{title}</span>
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
};

export default HemreylikPage;
