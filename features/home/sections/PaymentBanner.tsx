import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import PinnedRow from "@/components/animation/PinnedRow";
import Container from "@/components/common/Container";
import { methodTexts, PAYMENT_METHODS, type PaymentMethodId } from "@/features/payment-options/methods";
import { cn } from "@/lib/utils";
import { Stagger } from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

type PaymentBannerProps = {
  title?: string;
  /** The method whose own page this is. */
  exclude?: PaymentMethodId;
};

const PaymentBanner = async ({ title, exclude }: PaymentBannerProps) => {
  const { messages, locale } = await getMessages();
  const t = messages.paymentOptions;

  const cards = PAYMENT_METHODS.filter((method) => method.id !== exclude).map((method) => ({
    ...method,
    ...methodTexts(t, method.id),
  }));

  const Row = exclude ? Fragment : PinnedRow;

  return (
    <section className="bg-page py-section">
      <Row>
        <Container className="flex flex-col gap-12">
          <SectionHeading title={title ?? messages.home.paymentEyebrow} centered />
          <Stagger className={cn(
              "grid grid-cols-1 gap-5",
              exclude ? "md:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4",
            )}
            itemClassName={exclude ? undefined : "fn-rise"}
            variant="rise" delay={0.1}>
            {cards.map((card) => (
              <Link
                key={card.id}
                href={addLocaleToPathname(`/payment-options/${card.id}`, locale)}
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-3xl text-white transition-[translate,box-shadow] duration-300 hover:shadow-[0_24px_48px_rgba(2,22,42,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan motion-safe:hover:-translate-y-1.5",
                  card.cardBackground,
                )}
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden mask-b-from-75%">
                  <Image
                    src={card.picture}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 420px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-right transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="relative flex flex-1 flex-col items-start gap-3 p-6 pt-2">
                  <h3 className="text-2xl leading-tight text-balance">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-6 text-white/85">{card.description}</p>
                  <span className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-xl bg-white/15 px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition-colors group-hover:bg-cyan group-hover:text-brand">
                    {t.learnMore}
                    <ArrowUpRightIcon aria-hidden weight="bold" />
                  </span>
                </div>
              </Link>
            ))}
          </Stagger>
        </Container>
      </Row>
    </section>
  );
};

export default PaymentBanner;
