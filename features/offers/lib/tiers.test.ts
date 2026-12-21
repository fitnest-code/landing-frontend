// Run: node --test features/offers/lib/tiers.test.ts (Node 22+ strips the types).
import assert from "node:assert/strict";
import { test } from "node:test";
import { tierOf, tiersById } from "./tiers.ts";

test("tier from a plan name in az/en/ru, any case", () => {
  const cases: [string, string | undefined][] = [
    ["Bronze", "bronze"], ["SILVER", "silver"], ["gold", "gold"], ["Platinum", "platinum"],
    ["Bronza", "bronze"], ["Gümüş", "silver"], ["QIZIL", "gold"], ["Platin", "platinum"], ["Bürünc", "bronze"],
    ["Бронза", "bronze"], ["СЕРЕБРО", "silver"], ["Золото", "gold"], ["платина", "platinum"],
    ["GÜMÜŞ", "silver"], ["Qızıl", "gold"], ["PLATİN", "platinum"], ["  Gold  ", "gold"],
    ["Basic", undefined], ["", undefined], [undefined as unknown as string, undefined],
  ];
  for (const [name, tier] of cases) assert.equal(tierOf(name), tier, name);
});

test("tiersById maps ids by name and skips unknown plans", () => {
  const map = tiersById([{ packageId: 9, name: "Золото" }, { packageId: 7, name: "Custom" }]);
  assert.deepEqual([...map], [[9, "gold"]]);
});
