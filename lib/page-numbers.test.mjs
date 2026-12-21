// Run: node --test lib/page-numbers.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { pageNumbers } from "./page-numbers.ts";

test("few pages: all of them", () => {
  assert.deepEqual(pageNumbers(1, 1), [1]);
  assert.deepEqual(pageNumbers(3, 7), [1, 2, 3, 4, 5, 6, 7]);
});

test("many pages: every page is reachable and the length never changes", () => {
  for (let page = 1; page <= 20; page++) {
    const shown = pageNumbers(page, 20);
    assert.equal(shown.length, 7);
    for (const near of [1, page - 1, page, page + 1, 20]) {
      if (near >= 1 && near <= 20) assert.ok(shown.includes(near), `${near} missing on page ${page}`);
    }
  }
});
