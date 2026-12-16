"use client";

import { useEffect, useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

type LegalContentsProps = { label: string; sections: { id: string; number?: string; title: string }[] };

/** The document's list of contents; on wide screens it stays in view and follows the reader. */
const LegalContents = ({ label, sections }: LegalContentsProps) => {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    // The section crossing the upper part of the screen is the one being read.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setActive(entry.target.id);
      },
      { rootMargin: "-20% 0px -75% 0px" },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [sections]);

  const list = (
    <ol className="flex flex-col">
      {sections.map(({ id, number, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className={cn(
              "flex gap-2 border-l-2 py-2 pl-4 text-sm leading-5 transition-colors duration-200 hover:text-heading focus-visible:outline-2 focus-visible:outline-cyan",
              active === id
                ? "border-cyan font-medium text-heading"
                : "border-border-muted text-desc-2 dark:text-title",
            )}
          >
            {number && <span className="tabular-nums">{number}.</span>}
            {title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="group rounded-2xl border border-border-muted bg-surface lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-5 text-base font-medium text-heading focus-visible:outline-2 focus-visible:outline-cyan [&::-webkit-details-marker]:hidden">
          {label}
          <CaretDownIcon aria-hidden weight="bold" className="transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <div className="px-5 pb-5">{list}</div>
      </details>
      <nav
        aria-label={label}
        className="sticky top-[calc(var(--fn-navbar-height)+1.5rem)] hidden max-h-[calc(100svh-var(--fn-navbar-height)-3rem)] overflow-y-auto overscroll-contain lg:block"
      >
        <p className="pb-4 text-base font-medium text-heading">{label}</p>
        {list}
      </nav>
    </>
  );
};

export default LegalContents;
