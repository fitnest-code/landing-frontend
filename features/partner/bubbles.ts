import { MAP_RATIO, type MapCity } from "./map-cities";

/** Everything here is in percent of the map's width. */
// shortcut: above 100 partners in one city the circle is taller than the map, make the bubbles smaller then
const BUBBLE = 6.8;
/** How far the circle may reach over the sides of the map. The page has at least this much room there. */
const OVERHANG = 4;
/** Half the size of a city's number with its name. */
const MARKER_REACH = 4;

/** How many of `count` go into each ring around the city: an outer ring gets more, as it is longer. */
function shareOut(count: number): number[] {
  // Rings of 6, 12, 18… are exactly full. Take as many rings as come nearest to that.
  const full = (rings: number) => 3 * rings * (rings + 1);
  let rings = 1;
  while (count * count > full(rings) * full(rings + 1)) rings++;
  // Rounding the running total loses nobody.
  const upTo = (ring: number) => Math.round((count * full(ring)) / full(rings));
  return Array.from({ length: rings }, (_, index) => upTo(index + 1) - upTo(index));
}

/**
 * Places for `count` partners in even rings around a city, so every number makes a round shape.
 * Ring after ring, each clockwise. The circle moves aside only where the map ends.
 */
export function bubbles(count: number, city: { x: number; y: number }) {
  let distance = 0;
  const places = shareOut(count).flatMap((size, ring) => {
    // Far enough from the ring before, and long enough for its own bubbles side by side.
    distance = Math.max(distance + BUBBLE, size > 1 ? BUBBLE / (2 * Math.sin(Math.PI / size)) : 0);
    return Array.from({ length: size }, (_, index) => {
      // Every second ring starts half a step later, between two bubbles of the one before.
      const angle = ((index + (ring % 2) / 2) / size) * 2 * Math.PI;
      return { x: Math.sin(angle) * distance, y: -Math.cos(angle) * distance, ring };
    });
  });

  const radius = distance + BUBBLE / 2;
  const place = (middle: number, from: number, to: number) => Math.min(Math.max(middle, from + radius), to - radius);
  return {
    radius,
    size: BUBBLE,
    x: place(city.x, -OVERHANG, 100 + OVERHANG),
    y: place(city.y / MAP_RATIO, 0, 100 / MAP_RATIO),
    places,
  };
}

/** Whether the open circle of one city lies over the number or the name of another. */
export function covers(open: MapCity, other: MapCity) {
  const { x, y, radius } = bubbles(open.partners.length, open);
  return Math.hypot(other.x - x, other.y / MAP_RATIO - y) < radius + MARKER_REACH;
}
