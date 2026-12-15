import Link from "next/link";
import Container from "@/components/common/Container";
import PaymentEllipse from "./PaymentEllipse";
import { cn } from "@/lib/utils";

type PaymentDetailHeroProps = {
  ellipseSrc: string;
  /** Wrap text in ** to make it bold; the rest of the title is then regular weight. */
  title: string;
  backLabel: string;
  backHref: string;
  arrowSrc?: string;
  arrowSrcDark?: string;
};

const PaymentDetailHero = ({
  ellipseSrc,
  title,
  backLabel,
  backHref,
  arrowSrc = "/icons/abb-detail/arrow-left.svg",
  arrowSrcDark = "/icons/coin-details/arrow-left-dark.svg",
}: PaymentDetailHeroProps) => {
  const titleParts = title.split("**");

  return (
    <section className="relative overflow-hidden bg-surface">
      <PaymentEllipse src={ellipseSrc} className="lg:hidden xl:flex" />
      <Container className="relative z-10 flex min-h-[220px] flex-col gap-8 py-10 md:min-h-[320px] md:gap-16 xl:min-h-[clamp(400px,32vw,720px)] xl:gap-20">
        <Link
          href={backHref}
          className="inline-flex w-fit items-center gap-2 rounded-lg py-3 text-base font-semibold leading-6 text-turquoise dark:text-cyan"
        >
          <img
            src={arrowSrc}
            alt=""
            width={24}
            height={24}
            className="size-6 dark:hidden"
          />
          <img
            src={arrowSrcDark}
            alt=""
            width={24}
            height={24}
            className="hidden size-6 dark:block"
          />
          {backLabel}
        </Link>
        <h1
          className={cn(
            "max-w-[608px] whitespace-pre-line font-manrope text-heading",
            titleParts.length > 1
              ? "text-2xl font-normal leading-9 md:text-[30px] md:leading-[46px] xl:max-w-[min(608px,40vw)]"
              : "text-[32px] font-extrabold leading-[1.3] md:text-[40px] md:leading-[60px]",
          )}
        >
          {titleParts.map((part, index) =>
            index % 2 ? (
              <strong key={index} className="font-extrabold">
                {part}
              </strong>
            ) : (
              part
            ),
          )}
        </h1>
      </Container>
    </section>
  );
};

export default PaymentDetailHero;
