import type { MembershipTier } from "@/lib/api/landing";
import { TIER_ORDER, tierOf } from "@/features/offers/lib/tiers";

export const MEMBERSHIPS = TIER_ORDER;

/** The tier named in the URL, or "" when it is missing or unknown. */
export const toMembership = (value?: string | null): MembershipTier | "" =>
  tierOf(value) ?? "";
