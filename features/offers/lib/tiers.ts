import type { MembershipTier } from "@/features/home/components/MembershipBadge";

export const TIER_ORDER: MembershipTier[] = ["bronze", "silver", "gold", "platinum"];

// Matched by id: the API translates names ("Бронза"), ids are the same in every language.
export const PACKAGE_ID: Record<MembershipTier, string> = {
  bronze: "1",
  silver: "2",
  gold: "3",
  platinum: "4",
};
