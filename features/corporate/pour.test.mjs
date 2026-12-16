import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { pour, RADIUS } from "./pour.ts";

const source = readFileSync(new URL("./LogoPile.tsx", import.meta.url), "utf8");
const seeds = source.match(/SEEDS = \[(.*)\]/)[1].split(",").map(Number);

test("circles never overlap, stay in the box and end in a low pile", () => {
  for (const seed of seeds) {
    const frames = pour(seed);
    for (const poses of frames) {
      poses.forEach((a, i) => {
        assert.ok(a.x > RADIUS - 0.001 && a.x < 1 - RADIUS + 0.001 && a.y > RADIUS - 0.001);
        for (const b of poses.slice(i + 1)) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > RADIUS * 2 * 0.995);
      });
    }
    assert.ok(Math.max(...frames.at(-1).map(({ y }) => y)) + RADIUS < 1.13);
    assert.ok(frames.at(-1).every(({ angle }) => angle === 0));
  }
});
