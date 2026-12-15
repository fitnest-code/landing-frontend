"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import {
  MEMBERSHIP_LABELS,
  TIER_ICON,
  TIER_SURFACE,
  type MembershipTier,
} from "@/features/home/components/MembershipBadge";
import { cn } from "@/lib/utils";

/** How far a small card reaches under the open one. */
const OVERLAP = 32;

type PlanStackProps = {
  tiers: MembershipTier[];
  href: string;
  labels: { title: string; hint: string; link: string };
};

/** The gym's plans as a pack of cards: the one under the cursor opens, the others shrink beneath it. */
const PlanStack = ({ tiers, href, labels }: PlanStackProps) => {
  const [active, setActive] = useState(0);
  // The strip of a small card that stays visible; narrower when there are many.
  const peek = tiers.length > 2 ? 44 : 60;
  const openWidth = `(100cqw - ${(tiers.length - 1) * peek}px)`;

  return (
    <section aria-label={labels.title} className="@container lg:col-start-2">
      <div className="relative h-80 sm:h-72">
        {tiers.map((tier, index) => {
          const Icon = TIER_ICON[tier];
          const open = index === active;
          const after = index > active;
          return (
            <div
              key={tier}
              // A tap must only open the card, not also reach the link that appears under the finger.
              onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
              className={cn(
                "absolute overflow-hidden rounded-3xl shadow-[0_8px_24px_rgba(2,22,42,0.16)] transition-[left,width,top,bottom] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                open ? "inset-y-0" : "inset-y-4",
                TIER_SURFACE[tier],
              )}
              style={{
                zIndex: tiers.length - Math.abs(index - active),
                left: after ? `calc(${index * peek - peek - OVERLAP}px + ${openWidth})` : index * peek,
                width: open ? `calc${openWidth}` : peek + OVERLAP,
              }}
            >
              {/* Before the text, so after opening a card Tab goes to its link. */}
              {!open && (
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  style={{ width: peek }}
                  className={cn(
                    "absolute inset-y-0 z-10 flex cursor-pointer flex-col items-center gap-3 py-5 text-lg motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500",
                    after ? "right-0" : "left-0",
                  )}
                >
                  <Icon aria-hidden weight="fill" size={24} />
                  <span className="[writing-mode:vertical-rl]">{MEMBERSHIP_LABELS[tier]}</span>
                </button>
              )}
              {/* As wide as the open card at all times, so the text does not jump while the card grows. */}
              <div
                inert={!open}
                style={{ width: `calc${openWidth}` }}
                className={cn(
                  "relative flex h-full flex-col justify-between gap-4 p-4 transition-opacity motion-reduce:transition-none sm:p-6",
                  open ? "opacity-100 delay-150 duration-300" : "opacity-0 duration-100",
                )}
              >
                <Icon aria-hidden weight="duotone" className="absolute -top-5 -right-6 size-36 opacity-20" />
                <div className="relative flex flex-col gap-2">
                  <h2 className="text-base">{labels.title}</h2>
                  <p className="flex flex-wrap items-center gap-2 text-2xl">
                    <Icon aria-hidden weight="fill" size={24} />
                    {MEMBERSHIP_LABELS[tier]}
                  </p>
                  <p className="max-w-72 text-base">{labels.hint.replace("{tier}", MEMBERSHIP_LABELS[tier])}</p>
                </div>
                <Link
                  href={href}
                  className="group relative flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-center text-base leading-5 font-medium text-brand transition-colors duration-300 hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  {labels.link}
                  <ArrowRightIcon
                    size={18}
                    className="shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PlanStack;
