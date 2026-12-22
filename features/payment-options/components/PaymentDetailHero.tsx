import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

type PaymentDetailHeroProps = {
  image: string;
  /** Ends in the picture's own colour, so the two blend. */
  background: string;
  title: string;
  description: string;
  facts?: { value: string; label: string }[];
  back?: { href: string; label: string };
  /** The picture already covers the whole banner instead of its right side. */
  fullImage?: boolean;
};

const PaymentDetailHero = ({
  image,
  background,
  title,
  description,
  facts = [],
  back,
  fullImage = false,
}: PaymentDetailHeroProps) => (
  <section className="px-(--fn-edge) pt-3">
    <div
      className={cn(
        "relative flex flex-col-reverse overflow-hidden rounded-3xl text-white xl:min-h-[clamp(440px,38vw,680px)] xl:flex-row xl:items-center",
        background,
      )}
    >
      <div className="relative z-10 flex flex-col items-start gap-8 p-6 md:p-10 xl:max-w-[48%] xl:py-14 xl:pl-16">
        {back && (
          <Link
            href={back.href}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white/15 px-5 text-sm font-medium backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeftIcon aria-hidden weight="bold" />
            {back.label}
          </Link>
        )}
        <div className="flex flex-col gap-4">
          <h1 className="text-[2rem] leading-[1.15] font-medium text-balance whitespace-pre-line md:text-5xl xl:text-6xl">
            {title}
          </h1>
          <p className="max-w-lg text-base leading-7 text-pretty whitespace-pre-line xl:max-w-[26rem] text-white/90 md:text-lg">
            {description}
          </p>
        </div>
        {facts.length > 0 && (
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse">
                <dt className="text-sm text-white/85">{fact.label}</dt>
                <dd className="text-2xl font-medium md:text-3xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <Image
        src={image}
        alt=""
        width={1616}
        height={920}
        priority
        sizes="(min-width: 1280px) 70vw, 130vw"
        className={cn(
          "h-[230px] w-full object-cover object-right sm:h-[340px] lg:h-[26rem] xl:absolute xl:inset-y-0 xl:right-0 xl:h-full",
          fullImage
            ? "max-xl:mask-b-from-70%"
            : "max-xl:mask-b-from-75% xl:w-auto xl:max-w-none xl:mask-l-from-55% xl:mask-l-to-95%",
        )}
      />
    </div>
  </section>
);

export default PaymentDetailHero;
