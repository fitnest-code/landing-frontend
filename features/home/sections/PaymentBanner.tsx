import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { getMessages } from "@/lib/i18n/server";
import { addLocaleToPathname } from "@/lib/i18n/config";
import Container from "@/components/common/Container";
import { cn } from "@/lib/utils";
import { Stagger } from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const PaymentBanner = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.paymentOptions;

  // Backgrounds start in the picture's own colour, so its cut corner does not show.
  const cards = [
    {
      id: "birbank",
      title: t.birbankTitle,
      description: t.birbankDescription,
      image: "birbank-hero.webp",
      background: "bg-[linear-gradient(#d4033f,#7d0027_55%)]",
    },
    {
      id: "abb",
      title: t.abbTitle,
      description: t.abbDescription,
      image: "abb-hero.webp",
      background: "bg-[linear-gradient(#004dce,#002a8c_55%)]",
    },
    {
      id: "bob",
      title: t.bobTitle,
      description: t.bobDescription,
      image: "bob-hero-ellipse.webp",
      background: "bg-[linear-gradient(#02a1f5,#004e96_55%)]",
    },
    {
      id: "coin",
      title: t.coinTitle,
      description: t.coinDescription,
      image: "coin-hero-dark.webp",
      background: "bg-[linear-gradient(#06263c,#0a3a55_70%)]",
    },
  ];

  return (
    <section className="bg-surface py-16 md:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading title={messages.home.paymentEyebrow} centered />
        <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4" variant="rise" delay={0.1}>
          {cards.map((card) => (
            <Link
              key={card.id}
              href={addLocaleToPathname(`/payment-options/${card.id}`, locale)}
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-3xl text-white transition-[translate,box-shadow] duration-300 hover:shadow-[0_24px_48px_rgba(2,22,42,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan motion-safe:hover:-translate-y-1.5",
                card.background,
              )}
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden mask-b-from-75%">
                <Image
                  src={`/images/payment-options/${card.image}`}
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
                <span className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition-colors group-hover:bg-cyan group-hover:text-brand">
                  {t.learnMore}
                  <ArrowUpRightIcon aria-hidden weight="bold" />
                </span>
              </div>
            </Link>
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default PaymentBanner;
