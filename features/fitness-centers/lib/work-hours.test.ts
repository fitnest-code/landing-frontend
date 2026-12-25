// Run: node --test features/fitness-centers/lib/work-hours.test.ts (Node 22+ strips the types).
import assert from "node:assert/strict";
import { test } from "node:test";
import { hoursGroups } from "./work-hours.ts";

const line = "Monday – Friday: 09:00 - 18:00";
const kinds = (...args: Parameters<typeof hoursGroups>) => hoursGroups(...args).map(({ kind }) => kind);

test("hours keep who they are for, general first", () => {
  assert.deepEqual(kinds([line], { general: [], women: [line], men: [] }, "en"), ["women"]);
  assert.deepEqual(kinds([line], { men: [line], women: [line], general: [line] }, "en"), ["general", "women", "men"]);
});

test("without that information two lists are women's and men's, one has no name", () => {
  assert.deepEqual(kinds([line, "Sunday: 10:00 - 12:00"], undefined, "en"), [null]);
  assert.deepEqual(kinds(["Tuesday: 10:00 - 12:00", line], null, "en"), ["women", "men"]);
  assert.deepEqual(kinds([], null, "en"), []);
});
