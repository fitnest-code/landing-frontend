import Link from "next/link";
import { CreditCardIcon } from "@hugeicons/core-free-icons";
import {
  MEMBERSHIP_LABELS,
  MetalFace,
  TIER_SURFACE,
  type MembershipTier,
} from "@/features/home/components/MembershipBadge";
import { cn } from "@/lib/utils";
import { gymCardClass, planCardClass } from "../lib/gym-page";
import { MEMBERSHIPS } from "../lib/membership";
import SectionTitle from "./SectionTitle";

type PlanStackProps = {
  tiers: MembershipTier[];
  href: string;
  labels: { title: string; link: string; notIncluded: string };
};

const cardClass = "@container relative block aspect-[1.586] overflow-hidden rounded-2xl";

/**
 * All four plans as cards, the size of those on the plans page: the ones this gym admits lead to the plans,
 * the others are greyed out, so every gym looks alike and shows which plan gets you in.
 */
const PlanStack = ({ tiers, href, labels }: PlanStackProps) => (
  <section className={cn(gymCardClass, planCardClass)}>
    <SectionTitle icon={CreditCardIcon}>{labels.title}</SectionTitle>
    <ul className="grid grid-cols-2 gap-3">
      {MEMBERSHIPS.map((tier) => (
        <li key={tier}>
          {tiers.includes(tier) ? (
            <Link
              href={href}
              className={cn(
                cardClass,
                "shadow-[0_8px_20px_-8px_rgba(2,22,42,0.35)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_28px_-10px_rgba(2,22,42,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan motion-reduce:transition-none",
                TIER_SURFACE[tier],
              )}
            >
              <MetalFace tier={tier} />
              <span className="sr-only">{labels.link}</span>
            </Link>
          ) : (
            <div aria-label={`${MEMBERSHIP_LABELS[tier]}: ${labels.notIncluded}`} className={cn(cardClass, "bg-black/[0.04] dark:bg-white/5")}>
              <div aria-hidden className={cn("absolute inset-0 opacity-35 grayscale", TIER_SURFACE[tier])}>
                <MetalFace tier={tier} />
              </div>
              <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-2 py-0.5 text-xs font-medium text-desc-2 dark:bg-page/90 dark:text-desc">
                {labels.notIncluded}
              </span>
            </div>
          )}
        </li>
      ))}
    </ul>
  </section>
);

export default PlanStack;
