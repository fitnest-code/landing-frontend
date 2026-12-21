import type { LandingFaq, LandingFaqs } from "@/lib/api/landing";

export type FaqGroup = { id: string; name: string; imageUrl: string | null; items: LandingFaq[] };

/** Questions under their categories, in the order of the categories. Empty ones are left out; questions without one come last. */
export const groupFaqs = ({ items, categories }: LandingFaqs, otherName: string): FaqGroup[] =>
  [...categories, null]
    .map((category) => ({
      id: `faq-${category?.id ?? "other"}`,
      name: category?.name ?? otherName,
      imageUrl: category?.imageUrl ?? null,
      items: items.filter((item) => (item.category?.id ?? null) === (category?.id ?? null)),
    }))
    .filter((group) => group.items.length > 0);

/** "Ödəniş", "odenis" and "ÖDƏNİŞ" are the same word to someone searching. */
const fold = (text: string) =>
  text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i").replace(/ə/g, "e");

export const searchFaqs = (groups: FaqGroup[], query: string): FaqGroup[] => {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return groups;
  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter(({ question, answer }) => {
        const text = fold(`${question} ${answer}`);
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((group) => group.items.length > 0);
};
