import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

registerHooks({ resolve: (name, context, next) => next(name === "./map-cities" ? "./map-cities.ts" : name, context) });
const { bubbles, covers, pickPartners } = await import("./bubbles.ts");

test("every shape: everyone has a place, nobody overlaps, all fit", () => {
  for (const count of [1, 2, 3, 4, 5, 6, 18]) {
    const { places, size, radius, x, y } = bubbles(count, { x: 89, y: 43 });
    assert.equal(places.length, count);
    assert.ok(x + radius <= 104.001 && y - radius >= -0.001, `${count} fits`);
    const all = [{ x: 0, y: 0 }, ...places];
    all.forEach((a, i) => {
      assert.ok(Math.hypot(a.x, a.y) + size / 2 < radius + 0.001, `${count} is inside`);
      all.slice(i + 1).forEach((b) => assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > size - 0.001, `${count} overlaps`));
    });
  }
});

test("a small city opens exactly on its own place", () => {
  const { x, y } = bubbles(6, { x: 50, y: 61.5 });
  assert.deepEqual([x, Math.round(y)], [50, 50]);
});

test("the shown partners and the plus fill the shape, two of them stores", () => {
  const pick = (gyms, stores, places) => {
    const { shown, more } = pickPartners(Array.from({ length: gyms + stores }, (_, i) => ({ isStore: i >= gyms })), places);
    return [shown.length, shown.filter((partner) => partner.isStore).length, more];
  };
  assert.deepEqual(
    [pick(154, 9), pick(18, 0), pick(12, 0), pick(3, 9), pick(4, 2), pick(1, 0), pick(154, 9, 12)],
    [[17, 2, 146], [18, 0, 0], [5, 0, 7], [5, 2, 7], [6, 2, 0], [1, 0, 0], [11, 2, 152]],
  );
});

test("Baku hides Sumgait but not Ganja", () => {
  const city = (x, y, count) => ({ x, y, partners: Array.from({ length: count }) });
  const [baku, sumgait, ganja] = [city(89.1, 42.8, 38), city(85.7, 37.8, 6), city(28.8, 35, 6)];
  assert.deepEqual([covers(baku, sumgait), covers(baku, ganja), covers(ganja, baku)], [true, false, false]);
});

test("spread: around Baku nobody overlaps, fixed circles stay", async () => {
  const { spread } = await import("./map-cities.ts");
  const placed = spread([
    { x: 0, y: 0, size: 44, fixed: true },
    { x: -38, y: -48, size: 28, fixed: true },
    { x: -27, y: -18, size: 20 },
    { x: -25, y: -22, size: 20 },
    { x: -19, y: -41, size: 20 },
  ]);
  assert.deepEqual([placed[0].x, placed[0].y, placed[1].x, placed[1].y], [0, 0, -38, -48]);
  placed.forEach((a, i) =>
    placed.slice(i + 1).forEach((b) => assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= (a.size + b.size) / 2 + 2.9)),
  );
  // Each moves only a little from where it really is.
  assert.ok(Math.hypot(placed[2].x + 27, placed[2].y + 18) < 20);
});

test("placeNames: a name never lands on another circle or name", async () => {
  const { placeNames } = await import("./map-cities.ts");
  // Mingəçevir and Yevlax: the second sits right below the first.
  const sides = placeNames([
    { x: 100, y: 100, size: 24, tier: "sm", name: "Mingəçevir" },
    { x: 104, y: 130, size: 24, tier: "sm", name: "Yevlax" },
  ]);
  assert.notEqual(sides[0], "below");
  assert.equal(sides[1], "below");
});

test("placeNames: a side must be free at every screen width", async () => {
  const { placeNames } = await import("./map-cities.ts");
  // Sumqayıt and Abşeron: apart on tablets, but on desktops Abşeron moves under Sumqayıt's name.
  const circles = [
    { x: 100, y: 100, size: 32, tier: "md", name: "Sumqayıt" },
    { x: 100, y: 200, size: 24, tier: "sm", name: "Abşeron" },
  ];
  assert.equal(placeNames(circles)[0], "below");
  const sides = placeNames(circles, [[{ x: 100, y: 100 }, { x: 110, y: 135 }]]);
  assert.notEqual(sides[0], "below");
});
