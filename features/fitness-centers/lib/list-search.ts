import type { LandingPageRequest, MembershipTier } from "@/lib/api/landing";
import { toMembership } from "./membership";

export const LIST_VIEWS = ["big", "list", "grid"] as const;
export type ListView = (typeof LIST_VIEWS)[number];

/** Cards on one page. Each fills whole rows. */
export const PAGE_SIZE: Record<ListView, number> = { big: 5, list: 12, grid: 16 };

const MAX_CHARS = 80;
const MAX_PAGE = 10_000;

/** What the address of a list says: the same on the server and in the browser. */
export type ListSearch = {
  q: string;
  city: string;
  rayon: string;
  category: string;
  membership: MembershipTier | "";
  view: ListView;
  page: number;
};

/** Anybody can write anything in the address, so every value is limited here. */
export const readListSearch = (params: { get(name: string): string | null }): ListSearch => {
  const text = (name: string) => (params.get(name) ?? "").trim().slice(0, MAX_CHARS);
  return {
    q: text("q"),
    city: text("city"),
    rayon: text("rayon"),
    category: text("category"),
    membership: toMembership(params.get("membership")),
    view: LIST_VIEWS.find((name) => name === params.get("view")) ?? "list",
    page: Math.min(MAX_PAGE, Math.max(1, Math.trunc(Number(params.get("page"))) || 1)),
  };
};

export const toPageRequest = ({ view, ...search }: ListSearch): LandingPageRequest => ({ ...search, pageSize: PAGE_SIZE[view] });

/** The same for the `searchParams` of a page. */
export const readPageSearch = (params: Record<string, string | string[] | undefined>) =>
  readListSearch({ get: (name) => [params[name]].flat()[0] ?? null });
