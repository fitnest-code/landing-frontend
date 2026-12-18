import type { MembershipTier } from "@/features/home/components/MembershipBadge";

export const TIER_ORDER: MembershipTier[] = ["bronze", "silver", "gold", "platinum"];

// Plan names come translated (az/en/ru), so a tier is read from the name, never from an id.
// The same rule is implemented in the backends: keep them in step.
const NAMES: [MembershipTier, string[]][] = [
  ["platinum", ["platin", "платин"]],
  ["gold", ["gold", "qizil", "золот"]],
  ["silver", ["silver", "gumus", "серебр"]],
  ["bronze", ["bronz", "burunc", "бронз"]],
];

const FOLD: Record<string, string> = { ı: "i", ü: "u", ş: "s", ç: "c", ö: "o", ğ: "g", ə: "e", ё: "е" };

const normalize = (name: string) =>
  name
    .replace(/[İI]/g, "i")
    .toLowerCase()
    .replace(/[ıüşçöğəё]/g, (char) => FOLD[char] ?? char)
    .trim();

/** The tier a plan name stands for in any language and letter case, or undefined when unknown. */
export const tierOf = (name?: string | null): MembershipTier | undefined => {
  const text = normalize(name ?? "");
  return NAMES.find(([, words]) => words.some((word) => text.includes(word)))?.[0];
};

/** The package of a tier, found by its name. */
export const packageOf = <T extends { name: string }>(packages: T[], tier: MembershipTier) =>
  packages.find((item) => tierOf(item.name) === tier);

/** Package id to tier, for data that only carries ids (store discounts). */
export const tiersById = (packages: { packageId: number; name: string }[]) =>
  new Map(packages.flatMap(({ packageId, name }) => (tierOf(name) ? [[packageId, tierOf(name)!] as const] : [])));
