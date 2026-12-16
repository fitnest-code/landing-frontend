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
  <section className="px-3 pt-3 md:px-5">
    <div
      className={cn(
        "relative flex flex-col-reverse overflow-hidden rounded-3xl text-white lg:min-h-[clamp(440px,38vw,680px)] lg:flex-row lg:items-center",
        background,
      )}
    >
      <div className="relative z-10 flex flex-col items-start gap-8 p-6 md:p-10 lg:max-w-[48%] lg:py-14 xl:pl-16">
        {back && (
          <Link
            href={back.href}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-5 text-sm font-medium backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeftIcon aria-hidden weight="bold" />
            {back.label}
          </Link>
        )}
        <div className="flex flex-col gap-4">
          <h1 className="text-[2rem] leading-[1.15] font-medium text-balance whitespace-pre-line md:text-5xl xl:text-6xl">
            {title}
          </h1>
          <p className="max-w-lg text-base leading-7 text-pretty whitespace-pre-line text-white/90 md:text-lg">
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
        sizes="(min-width: 1024px) 70vw, 130vw"
        className={cn(
          "h-[230px] w-full object-cover object-right sm:h-[340px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full",
          fullImage
            ? "max-lg:mask-b-from-70%"
            : "max-lg:mask-b-from-75% lg:w-auto lg:max-w-none lg:mask-l-from-55% lg:mask-l-to-95%",
        )}
      />
    </div>
  </section>
);

export default PaymentDetailHero;
