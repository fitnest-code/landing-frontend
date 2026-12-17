"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight02Icon,
  CreditCardIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  MEMBERSHIP_LABELS,
  MetalFace,
  TIER_ICON,
  TIER_SURFACE,
  type MembershipTier,
} from "@/features/home/components/MembershipBadge";
import { cn } from "@/lib/utils";
import { gymCardClass, planCardClass } from "../lib/gym-page";
import SectionTitle from "./SectionTitle";

/** A tone of each metal for the text on the card. */
const TIER_TEXT: Record<MembershipTier, string> = {
  bronze: "text-[#69380f]",
  silver: "text-[#47556f]",
  gold: "text-[#755204]",
  platinum: "text-[#343439]",
};

/** How far a small card reaches under the open one. */
const OVERLAP = 32;

type PlanPackProps = {
  tiers: MembershipTier[];
  href: string;
  linkLabel: string;
  className?: string;
};

/** A pack of plan cards: the one under the cursor opens, the others shrink beneath it. The open card leads to the plans. The parent must be a `@container`. */
export const PlanPack = ({ tiers, href, linkLabel, className }: PlanPackProps) => {
  const [active, setActive] = useState(0);
  // The strip of a small card that stays visible; narrower when there are many.
  const peek = tiers.length > 2 ? 44 : 60;
  const openWidth = `(100cqw - ${(tiers.length - 1) * peek}px)`;

  return (
    <div className={cn("relative h-64", className)}>
      {tiers.map((tier, index) => {
        const open = index === active;
        const after = index > active;
        return (
          <div
            key={tier}
            // A tap must only open the card, not also reach the link that appears under the finger.
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
            className={cn(
              "absolute overflow-hidden rounded-3xl shadow-[0_8px_24px_rgba(2,22,42,0.16)] transition-[left,width,top,bottom] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              open ? "inset-y-0" : "inset-y-4",
              TIER_SURFACE[tier],
            )}
            style={{
              zIndex: tiers.length - Math.abs(index - active),
              left: after ? `calc(${index * peek - peek - OVERLAP}px + ${openWidth})` : index * peek,
              width: open ? `calc${openWidth}` : peek + OVERLAP,
            }}
          >
            {/* Before the text, so after opening a card Tab goes to it. */}
            {!open && (
              <button
                type="button"
                onClick={() => setActive(index)}
                style={{ width: peek }}
                className={cn(
                  "absolute inset-y-0 z-10 flex cursor-pointer flex-col items-center gap-3 py-5 text-lg motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500",
                  TIER_TEXT[tier],
                  after ? "right-0" : "left-0",
                )}
              >
                {/* Turned the same way as the name. */}
                <HugeiconsIcon aria-hidden icon={TIER_ICON[tier].icon} size={24} className={cn("rotate-90", TIER_ICON[tier].color)} />
                <span className="[writing-mode:vertical-rl]">{MEMBERSHIP_LABELS[tier]}</span>
              </button>
            )}
            {/* As wide as the open card at all times, so the text does not jump while the card grows. */}
            <Link
              href={href}
              inert={!open}
              style={{ width: `calc${openWidth}` }}
              className={cn(
                "group relative block h-full overflow-hidden rounded-3xl p-4 transition-opacity focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current motion-reduce:transition-none sm:p-6",
                TIER_TEXT[tier],
                open ? "opacity-100 delay-150 duration-300" : "opacity-0 duration-100",
              )}
            >
              <MetalFace tier={tier} />
              <span className="sr-only">{linkLabel}</span>
              <HugeiconsIcon
                aria-hidden
                icon={ArrowRight02Icon}
                size={24}
                className="absolute top-4 right-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1 sm:top-6 sm:right-6"
              />
            </Link>
          </div>
        );
      })}
    </div>
  );
};

type PlanStackProps = {
  tiers: MembershipTier[];
  href: string;
  labels: { title: string; link: string };
};

/** The gym's plans. */
const PlanStack = ({ tiers, href, labels }: PlanStackProps) => (
  <section className={cn(gymCardClass, planCardClass, "@container")}>
    <SectionTitle icon={CreditCardIcon}>{labels.title}</SectionTitle>
    <PlanPack tiers={tiers} href={href} linkLabel={labels.link} className="md:max-lg:h-auto md:max-lg:min-h-64 md:max-lg:flex-1" />
  </section>
);

export default PlanStack;
