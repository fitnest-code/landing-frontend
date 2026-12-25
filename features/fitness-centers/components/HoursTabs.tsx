"use client";

import { useId, useState, type ReactNode } from "react";
import { FemaleSymbolIcon, MaleSymbolIcon, UserMultipleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import type { HoursKind } from "../lib/work-hours";

const ICONS = { general: UserMultipleIcon, women: FemaleSymbolIcon, men: MaleSymbolIcon };
const boxClass = "flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-2 text-base font-medium";

type HoursTabsProps = { label: string; tabs: { kind: HoursKind; label: string; panel: ReactNode }[] };

/** Whose hours are shown; with one kind only its name. */
const HoursTabs = ({ label, tabs }: HoursTabsProps) => {
  const id = useId();
  const [active, setActive] = useState(tabs[0].kind);
  const content = (tab: (typeof tabs)[number]) => (
    <>
      <HugeiconsIcon aria-hidden icon={ICONS[tab.kind]} size={18} strokeWidth={1.5} className="shrink-0" />
      <span className="truncate">{tab.label}</span>
    </>
  );

  if (tabs.length === 1) {
    return (
      <>
        <p className={cn(boxClass, "flex-none bg-black/[0.04] text-heading dark:bg-white/5")}>{content(tabs[0])}</p>
        {tabs[0].panel}
      </>
    );
  }

  return (
    <>
      <div role="group" aria-label={label} className="flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.kind}
            type="button"
            aria-pressed={tab.kind === active}
            aria-controls={`${id}-${tab.kind}`}
            onClick={() => setActive(tab.kind)}
            className={cn(
              boxClass,
              "cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-cyan max-sm:h-14 max-sm:flex-col max-sm:gap-0.5 max-sm:px-1 max-sm:text-sm",
              tab.kind === active
                ? "bg-cyan text-brand"
                : "bg-black/[0.04] text-title hover:text-heading dark:bg-white/5",
            )}
          >
            {content(tab)}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab.kind} id={`${id}-${tab.kind}`} hidden={tab.kind !== active}>
          {tab.panel}
        </div>
      ))}
    </>
  );
};

export default HoursTabs;
