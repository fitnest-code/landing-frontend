"use client";

import type { MouseEvent } from "react";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { useI18n } from "@/lib/i18n/provider";
import { pageNumbers } from "@/lib/page-numbers";
import { cn } from "@/lib/utils";

const itemClass =
  "grid size-10 place-items-center rounded-xl text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:size-11";

type PaginationProps = { page: number; count: number; hrefFor: (page: number) => string; onChange: (page: number) => void };

/** Real links, so search engines and "open in new tab" reach every page; a normal click only changes the list. */
const Pagination = ({ page, count, hrefFor, onChange }: PaginationProps) => {
  const { t } = useI18n();
  if (count < 2) return null;

  const link = (target: number) => ({
    href: hrefFor(target),
    onClick: (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      onChange(target);
    },
  });
  const arrow = (target: number, label: string, Icon: typeof CaretLeftIcon) =>
    target < 1 || target > count ? (
      <span aria-hidden className={cn(itemClass, "text-title opacity-40")}>
        <Icon size={18} weight="bold" />
      </span>
    ) : (
      <a {...link(target)} aria-label={label} className={cn(itemClass, "text-heading hover:bg-black/[0.06] dark:hover:bg-white/10")}>
        <Icon size={18} weight="bold" aria-hidden />
      </a>
    );

  return (
    <nav aria-label={t.centers.pages} className="flex items-center justify-center gap-0.5 pt-6 sm:gap-1.5">
      {arrow(page - 1, t.centers.previousPage, CaretLeftIcon)}
      {pageNumbers(page, count).map((number, index) =>
        number === null ? (
          <span key={`gap-${index}`} aria-hidden className={cn(itemClass, "text-title max-sm:w-5")}>
            …
          </span>
        ) : (
          <a
            key={number}
            {...link(number)}
            aria-current={number === page ? "page" : undefined}
            className={cn(
              itemClass,
              number === page
                ? "bg-brand text-white dark:bg-cyan dark:text-brand"
                : "text-heading hover:bg-black/[0.06] dark:hover:bg-white/10",
            )}
          >
            {number}
          </a>
        ),
      )}
      {arrow(page + 1, t.centers.nextPage, CaretRightIcon)}
    </nav>
  );
};

export default Pagination;
