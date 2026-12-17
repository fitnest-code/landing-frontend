import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

registerHooks({ resolve: (name, context, next) => next(name === "./map-cities" ? "./map-cities.ts" : name, context) });
const { bubbles, covers } = await import("./bubbles.ts");

test("any number of partners: everyone has a place, nobody overlaps, the shape is balanced", () => {
  for (let count = 1; count <= 100; count++) {
    const { places, size, radius, x, y } = bubbles(count, { x: 89, y: 43 });
    assert.equal(places.length, count);
    assert.ok(x + radius <= 104.001 && y - radius >= -0.001, `${count} fits`);
    const all = [{ x: 0, y: 0 }, ...places];
    all.forEach((a, i) =>
      all.slice(i + 1).forEach((b) => assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > size - 0.001, `${count} overlaps`)),
    );
    if (count > 1) {
      const middle = [places.reduce((sum, p) => sum + p.x, 0), places.reduce((sum, p) => sum + p.y, 0)];
      assert.ok(Math.hypot(...middle) < 0.001, `${count} is balanced`);
    }
  }
});

test("a small city opens exactly on its own place", () => {
  const { x, y } = bubbles(6, { x: 50, y: 61.5 });
  assert.deepEqual([x, Math.round(y)], [50, 50]);
});

test("Baku hides Sumgait but not Ganja", () => {
  const city = (x, y, count) => ({ x, y, partners: Array.from({ length: count }) });
  const [baku, sumgait, ganja] = [city(89.1, 42.8, 38), city(85.7, 37.8, 6), city(28.8, 35, 6)];
  assert.deepEqual([covers(baku, sumgait), covers(baku, ganja), covers(ganja, baku)], [true, false, false]);
});
