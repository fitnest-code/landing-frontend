import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

type PaymentMethodCardProps = {
  href: string;
  image: string;
  title: string;
  description: string;
  facts?: { value: string; label: string }[];
  ctaLabel: string;
  dark?: boolean;
  /** Place in the stack: each card stops a little lower than the one before. */
  index: number;
};

/** On large screens the cards stack like cards in a wallet while the page scrolls. */
const PaymentMethodCard = ({
  href,
  image,
  title,
  description,
  facts = [],
  ctaLabel,
  dark = false,
  index,
}: PaymentMethodCardProps) => (
  <article
    style={{ "--stack-offset": `${index * 0.875}rem` } as CSSProperties}
    className={cn(
      // A card covered by the next ones comes forward when its link gets the keyboard focus.
      "relative flex flex-col overflow-hidden rounded-3xl shadow-[0_-6px_24px_rgba(2,22,42,0.08)] has-[:focus-visible]:z-10 lg:sticky lg:top-[calc(var(--fn-navbar-height)+1rem+var(--stack-offset))] lg:h-[min(40rem,46vw,calc(100svh-var(--fn-navbar-height)-5rem))] lg:min-h-[26rem] lg:justify-center",
      dark ? "bg-[#011f37] text-white" : "bg-white text-brand-navy",
    )}
  >
    <Image
      src={image}
      alt=""
      width={1920}
      height={1048}
      priority={index === 0}
      sizes="(min-width: 1024px) 80vw, 150vw"
      className="h-auto min-h-[220px] w-full object-cover object-right lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-auto lg:max-w-none lg:mask-l-from-70%"
    />
    <div className="relative flex flex-col items-start gap-8 p-6 sm:p-8 lg:max-w-[44%] lg:p-10 xl:max-w-[42%] xl:p-16">
      <div className="flex flex-col gap-4">
        <h2 className="text-[2rem] leading-[1.15] font-medium text-balance whitespace-pre-line lg:text-4xl xl:text-5xl">{title}</h2>
        <p className={cn("text-base leading-7 text-pretty", dark ? "text-white/80" : "text-[#3d5a75]")}>{description}</p>
      </div>
      {facts.length > 0 && (
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse">
              <dt className="text-sm text-[#3d5a75]">{fact.label}</dt>
              <dd className="text-2xl font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <Link
        href={href}
        className={cn(
          "inline-flex min-h-12 items-center gap-2 rounded-xl px-6 font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan",
          dark ? "bg-cyan text-brand hover:bg-white" : "bg-brand text-white hover:bg-cyan hover:text-brand",
        )}
      >
        {ctaLabel}
        <span className="sr-only">: {title}</span>
        <ArrowUpRightIcon aria-hidden weight="bold" />
      </Link>
    </div>
  </article>
);

export default PaymentMethodCard;
