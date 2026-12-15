import type { MembershipTier } from "@/lib/api/landing";

export const MEMBERSHIPS: MembershipTier[] = ["bronze", "silver", "gold", "platinum"];

/** The tier named in the URL, or "" when it is missing or unknown. */
export const toMembership = (value?: string | null): MembershipTier | "" =>
  MEMBERSHIPS.find((tier) => tier === value?.toLowerCase()) ?? "";
