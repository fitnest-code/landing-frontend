import Image from "next/image";
import type { ReactNode } from "react";

type StatusScreenProps = {
  title: string;
  text: string;
  /** Shows "404" with the FitNest coin as its zero. */
  code404?: boolean;
  children: ReactNode;
};

/** A page that says what went wrong and where to go next. */
const StatusScreen = ({ title, text, code404 = false, children }: StatusScreenProps) => (
  <section className="fn-status-screen flex min-h-[70svh] flex-col items-center justify-center gap-6 bg-page px-5 py-16 text-center text-ink">
    <div aria-hidden className="flex items-center text-[7.5rem] leading-none font-medium text-heading sm:text-[11rem] md:text-[15rem]">
      {code404 && "4"}
      <Image
        src="/images/fitnest-3d.webp"
        alt=""
        width={974}
        height={977}
        preload
        sizes="(min-width: 768px) 16rem, 8rem"
        className="size-[0.95em] motion-safe:animate-in motion-safe:spin-in-180 motion-safe:zoom-in-50 motion-safe:duration-1000"
      />
      {code404 && "4"}
    </div>
    <h1 className="text-3xl leading-tight font-medium text-balance text-heading md:text-5xl">{title}</h1>
    <p className="max-w-md text-lg leading-8 text-balance text-title">{text}</p>
    <div className="mt-2 flex flex-wrap items-center justify-center gap-3">{children}</div>
  </section>
);

export const statusMainAction =
  "inline-flex min-h-13 cursor-pointer items-center justify-center rounded-xl bg-cyan px-7 text-base font-semibold text-brand transition-colors hover:bg-[#5cebeb] dark:hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan";
export const statusOtherAction =
  "inline-flex min-h-13 items-center justify-center rounded-xl border border-ink/15 px-7 text-base font-semibold text-ink transition-colors hover:border-cyan hover:bg-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan";

export default StatusScreen;
