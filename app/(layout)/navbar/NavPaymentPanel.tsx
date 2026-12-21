"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { PAYMENT_METHODS } from "@/features/payment-options/methods";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

/** Each payment method as a small version of its banner. */
const NavPaymentPanel = ({ href }: { href: string }) => {
  const { t } = useI18n();

  return (
    <div className="flex w-[34rem] flex-col gap-2">
      <ul className="grid grid-cols-2 gap-2">
        {PAYMENT_METHODS.map((method) => (
          <li key={method.id}>
            <Link
              href={`${href}/${method.id}`}
              className={cn(
                "group/tile relative flex aspect-[1.9] items-end overflow-hidden rounded-2xl text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
                method.cardBackground,
              )}
            >
              <Image
                src={method.picture}
                alt=""
                fill
                sizes="270px"
                className="object-cover object-right mask-b-from-55% transition-transform duration-500 motion-safe:group-hover/tile:scale-105"
              />
              <span className="relative flex w-full items-center justify-between px-4 pb-3 text-base font-medium">
                {method.name}
                <ArrowUpRightIcon
                  aria-hidden
                  weight="bold"
                  className="transition-transform duration-300 motion-safe:group-hover/tile:rotate-45"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className="flex min-h-12 items-center justify-center rounded-2xl bg-brand/[0.06] text-base font-medium text-heading transition-colors duration-300 hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-cyan dark:bg-white/10 dark:hover:bg-white dark:hover:text-brand"
      >
        {t.nav.allPayments}
      </Link>
    </div>
  );
};

export default NavPaymentPanel;
