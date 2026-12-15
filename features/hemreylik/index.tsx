import Image from "next/image";
import type { ReactNode } from "react";
import Container from "@/components/common/Container";
import { getMessages } from "@/lib/i18n/server";

const ICON_BASE = "/icons/hemreylik";
const RULE_ICONS = ["user.svg", "close-circle.svg", "setting.svg", "coin.svg"];

const TermCard = ({ icon, children }: { icon: string; children: ReactNode }) => (
  <li className="flex items-center gap-3 rounded-[20px] border border-border-muted bg-surface px-5 py-6 sm:px-[26px] sm:py-7">
    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#e6f1ff]">
      <img src={`${ICON_BASE}/${icon}`} alt="" width={22} height={22} />
    </div>
    <div className="min-w-0 text-base leading-7 text-desc sm:text-lg">{children}</div>
  </li>
);

const CardTitle = ({ children }: { children: ReactNode }) => (
  <p className="text-lg font-medium leading-[30px] text-ink sm:text-xl sm:leading-[30px]">
    {children}
  </p>
);

const HemreylikPage = async () => {
  const { messages } = await getMessages();
  const t = messages.hemreylik;

  return (
    <div className="bg-page text-ink">
      <section className="relative overflow-hidden bg-[#02305d]">
        <Image
          src="/images/hemreylik/banner.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 100vw, 250vw"
          className="object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-[#02305d]/50 md:hidden" />
        <Container className="relative z-10 flex min-h-[320px] flex-col justify-center gap-6 py-10 md:gap-10 lg:h-[clamp(400px,32vw,720px)]">
          <h1 className="font-manrope text-[32px] font-extrabold leading-[1.3] text-white md:text-[40px] md:leading-[60px]">
            {t.title}
          </h1>
          <p className="max-w-[569px] whitespace-pre-line text-xl font-medium leading-8 text-white md:text-[30px] md:leading-[46px]">
            {t.subtitle}
          </p>
        </Container>
      </section>
      <section className="py-16 md:py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex max-w-[640px] flex-col gap-4">
            <h2 className="font-manrope text-[30px] font-extrabold leading-[46px] text-heading">
              {t.termsTitle}
            </h2>
            <p className="text-lg leading-7 text-title">{t.termsDescription}</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-x-6">
            <ul className="flex flex-col gap-5">
              {t.discounts.map((item) => (
                <TermCard key={item.months} icon="calendar.svg">
                  <CardTitle>
                    <span className="font-bold">{item.months}</span> {item.text}
                    <span className="font-bold text-[#1b6ed6]">{item.percent}</span>
                  </CardTitle>
                  <p className="font-bold">{item.price}</p>
                </TermCard>
              ))}
              <TermCard icon="calendar.svg">
                <CardTitle>{t.period.title}</CardTitle>
                <p>{t.period.description}</p>
              </TermCard>
            </ul>
            <ul className="flex flex-col gap-5">
              {t.rules.map((rule, index) => (
                <TermCard key={rule.title} icon={RULE_ICONS[index]}>
                  <CardTitle>{rule.title}</CardTitle>
                  <p>{rule.description}</p>
                </TermCard>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default HemreylikPage;
