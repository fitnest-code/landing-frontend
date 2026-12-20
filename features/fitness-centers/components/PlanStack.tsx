"use client";

import Link from "next/link";
import { useState } from "react";
import { CreditCardIcon } from "@hugeicons/core-free-icons";
import {
  MEMBERSHIP_LABELS,
  MetalFace,
  TierIcon,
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

/** There are four plans (bronze to platinum). */
const MAX_PLANS = 4;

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
  // The strip of a small card that stays visible: the same for any number of plans.
  const peek = 64;
  // The open card is as big as with all four plans, so a gym with one plan does not get a huge card.
  const openWidth = `100cqw - ${(MAX_PLANS - 1) * peek}px`;

  return (
    // The open card has the shape of the cards on the plans page (a bank card).
    // Centred: with fewer plans the pack is narrower than the column.
    <div
      className={cn("relative mx-auto", className)}
      style={{ height: `calc((${openWidth}) / 1.586)`, width: `calc(${openWidth} + ${(tiers.length - 1) * peek}px)` }}
    >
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
              width: open ? `calc(${openWidth})` : peek + OVERLAP,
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
                <TierIcon tier={tier} size={34} />
                <span className="[writing-mode:vertical-rl]">{MEMBERSHIP_LABELS[tier]}</span>
              </button>
            )}
            {/* As wide as the open card at all times, so the text does not jump while the card grows. */}
            <Link
              href={href}
              inert={!open}
              style={{ width: `calc(${openWidth})` }}
              className={cn(
                "group relative block h-full overflow-hidden rounded-3xl p-4 transition-opacity focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current motion-reduce:transition-none sm:p-6",
                TIER_TEXT[tier],
                open ? "opacity-100 delay-150 duration-300" : "opacity-0 duration-100",
              )}
            >
              <MetalFace tier={tier} />
              <span className="sr-only">{linkLabel}</span>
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
    <PlanPack tiers={tiers} href={href} linkLabel={labels.link} />
  </section>
);

export default PlanStack;
