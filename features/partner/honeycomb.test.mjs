import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

registerHooks({ resolve: (name, context, next) => next(name === "./map-cities" ? "./map-cities.ts" : name, context) });
const { covers, honeycomb } = await import("./honeycomb.ts");

test("everyone has a cell, inside the circle, and no two overlap", () => {
  for (const count of [2, 7, 8, 39, 62, 91]) {
    const { cells, cellWidth, radius, x, y } = honeycomb(count, { x: 89, y: 43 });
    assert.equal(cells.length, count);
    assert.deepEqual([cells[0].x, cells[0].y], [0, 0]);
    assert.ok(x + radius <= 104.001 && y - radius >= -0.001);
    assert.ok(cells.every((cell, i) => i === 0 || cell.ring >= cells[i - 1].ring));
    cells.forEach((a, i) => {
      assert.ok(Math.hypot(a.x, a.y) < radius);
      cells.slice(i + 1).forEach((b) => assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > cellWidth - 0.001));
    });
  }
});

test("a small city opens exactly on its own place", () => {
  const { x, y } = honeycomb(7, { x: 50, y: 61.5 });
  assert.deepEqual([x, Math.round(y)], [50, 50]);
});

test("Baku hides Sumgait but not Ganja", () => {
  const city = (x, y, count) => ({ x, y, partners: Array.from({ length: count }) });
  const [baku, sumgait, ganja] = [city(89.1, 42.8, 38), city(85.7, 37.8, 6), city(28.8, 35, 6)];
  assert.deepEqual([covers(baku, sumgait), covers(baku, ganja), covers(ganja, baku)], [true, false, false]);
});
