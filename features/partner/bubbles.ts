import { MAP_RATIO, type MapCity, type MapPartner } from "./map-cities";

/** Everything here is in percent of the map's width. */
const BUBBLE = 6.8;
/** How far the circle may reach over the sides of the map. The page has at least this much room there. */
const OVERHANG = 4;
/** Half the size of a city's number with its name. */
const MARKER_REACH = 4;
/** Places next to a city, and in the whole honeycomb. Only these are filled, so its shape has no holes. */
const ONE_RING = 6;
const TWO_RINGS = 18;
/** Stores among the shown partners, if the city has enough gyms. */
const STORES = 2;

const placesFor = (total: number) => Math.min(total, total < TWO_RINGS ? ONE_RING : TWO_RINGS);

/** The partners that fit into `places`, gyms first. If some are left, the last place is for "+" and `more` counts them. */
export function pickPartners(partners: MapPartner[], places = placesFor(partners.length)) {
  const gyms = partners.filter((partner) => !partner.isStore);
  const stores = partners.filter((partner) => partner.isStore);
  const room = partners.length > places ? places - 1 : partners.length;
  const storeCount = Math.min(stores.length, Math.max(STORES, room - gyms.length));
  const shown = [...gyms.slice(0, room - storeCount), ...stores.slice(0, storeCount)];
  return { shown, more: partners.length - shown.length, gymCount: gyms.length, storeCount: stores.length };
}

/**
 * Places for `count` partners around a city: up to six even, the next twelve close the honeycomb. Their order
 * is a spiral, clockwise and outwards, and each ring ends at the top. The shape moves aside only where the map ends.
 */
export function bubbles(count: number, city: { x: number; y: number }) {
  const inner = Math.min(count, ONE_RING);
  const places = Array.from({ length: count }, (_, index) => {
    const isInner = index < ONE_RING;
    const angle = isInner ? ((index + 1) / inner) * 2 * Math.PI : ((index - ONE_RING + 1) / 12) * 2 * Math.PI;
    // In the outer ring the corners, every second one, are further away than the sides.
    const distance = BUBBLE * (isInner ? 1 : index % 2 ? 2 : Math.sqrt(3));
    return { x: Math.sin(angle) * distance, y: -Math.cos(angle) * distance };
  });

  const radius = BUBBLE * (count > ONE_RING ? 2.5 : 1.5);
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
  const { x, y, radius } = bubbles(placesFor(open.partners.length), open);
  return Math.hypot(other.x - x, other.y / MAP_RATIO - y) < radius + MARKER_REACH;
}
