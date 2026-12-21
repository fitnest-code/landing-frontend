import assert from "node:assert/strict";
import test from "node:test";
import { registerHooks } from "node:module";

// The website is bundled, so its imports have no ".ts"; plain Node needs it.
registerHooks({ resolve: (name, context, next) => next(name === "./membership" ? `${name}.ts` : name, context) });
const { readListSearch, readPageSearch } = await import("../features/fitness-centers/lib/list-search.ts");

const read = (query) => readListSearch(new URLSearchParams(query));

test("an empty address is the first page of everything", () => {
  assert.deepEqual(read(""), { q: "", city: "", rayon: "", category: "", membership: "", view: "list", page: 1 });
});

test("strange values never reach the server", () => {
  for (const page of ["0", "-3", "abc", "NaN", ""]) assert.equal(read(`page=${page}`).page, 1);
  assert.equal(read("page=2.9").page, 2);
  assert.equal(read("page=Infinity").page, 10_000);
  assert.equal(read("page=1e300").page, 10_000);
  assert.equal(read("view=constructor").view, "list");
  assert.equal(read("membership=__proto__").membership, "");
  assert.equal(read(`q=${"a".repeat(500)}`).q.length, 80);
});

test("the server reads the same as the browser", () => {
  assert.deepEqual(readPageSearch({ page: "3", view: "grid", city: ["Bakı", "x"] }), read("page=3&view=grid&city=Bakı&city=x"));
});
