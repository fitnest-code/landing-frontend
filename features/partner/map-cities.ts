/**
 * The area drawn in public/images/partner/azerbaijan-dots.svg, in degrees. Checked against towns at their real
 * coordinates: Sumqayıt on its coast, Baku on the peninsula's south side, Lənkəran and the Absheron tip on the shore.
 */
const AREA = { west: 44.7, east: 50.5, south: 38.4, north: 42.0 };
export const MAP_RATIO = 1000 / 813;

/**
 * Around Baku the city of a partner is often a district or a suburb, so there the nearer of these
 * two counts, unless the partner names one of the Absheron places below. Elsewhere the partner's own city does.
 */
const BAKU = { latitude: 40.409, longitude: 49.867 };
const SUMGAIT = { latitude: 40.589, longitude: 49.668 };
const ABSHERON_DEGREES = 0.5;

/** Baku's own neighbours: a partner naming one of them is counted there, not in Baku. */
const BAKU_NEIGHBOURS = new Set(["Sumqayıt", "Xırdalan", "Masazır", "Abşeron"]);

/** Circle size by partners: at least this many make a large or medium one. */
const TIER_FROM = { lg: 40, md: 10 } as const;
export type Tier = "lg" | "md" | "sm";
/** Circle diameters in pixels, desktop and phone. */
const SIZE: Record<Tier, { desktop: number; phone: number }> = {
  lg: { desktop: 44, phone: 20 },
  md: { desktop: 32, phone: 14 },
  sm: { desktop: 24, phone: 10 },
};
/** Name height and width per letter, in pixels (desktop font sizes). */
const NAME: Record<Tier, { height: number; letter: number }> = {
  lg: { height: 20, letter: 8.8 },
  md: { height: 18, letter: 7.7 },
  sm: { height: 16, letter: 6.6 },
};
/** Map widths the circles are laid out for: phones, tablets and up, wide desktops. */
const LAYOUTS = { phone: 375, tablet: 720, desktop: 1200 } as const;
type Layout = keyof typeof LAYOUTS;

/** Moves circles apart until none covers another; fixed ones stay. All values in pixels. */
export function spread(circles: { x: number; y: number; size: number; fixed?: boolean }[], gap = 3) {
  const out = circles.map((circle) => ({ ...circle }));
  for (let round = 0; round < 300; round++) {
    let moved = false;
    out.forEach((a, i) =>
      out.slice(i + 1).forEach((b) => {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const apart = Math.hypot(dx, dy) || 0.01;
        const short = (a.size + b.size) / 2 + gap - apart;
        if (short <= 0 || (a.fixed && b.fixed)) return;
        moved = true;
        const share = a.fixed ? 0 : b.fixed ? 1 : 0.5;
        a.x -= (dx / apart) * short * share;
        a.y -= (dy / apart) * short * share;
        b.x += (dx / apart) * short * (1 - share);
        b.y += (dy / apart) * short * (1 - share);
      }),
    );
    if (!moved) break;
  }
  return out;
}

type Box = { left: number; top: number; right: number; bottom: number };
const overlaps = (a: Box, b: Box) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
const SIDES: MapCity["nameSide"][] = ["below", "right", "left", "above"];

/**
 * Each name on the first side, from below round to above, that covers no circle and no name placed before.
 * `alsoAt` are the same circles at other screen widths: the side must be free at every one of them.
 */
export function placeNames(circles: { x: number; y: number; size: number; tier: Tier; name: string }[], alsoAt: { x: number; y: number }[][] = []) {
  const layouts = [circles, ...alsoAt.map((spots) => circles.map((circle, i) => ({ ...circle, ...spots[i] })))];
  const discs: Box[][] = layouts.map((at) => at.map(({ x, y, size }) => ({ left: x - size / 2, top: y - size / 2, right: x + size / 2, bottom: y + size / 2 })));
  const taken: Box[][] = layouts.map(() => []);
  return circles.map(({ size, tier, name }, index) => {
    const { height, letter } = NAME[tier];
    const width = name.length * letter;
    const reach = size / 2 + 4;
    const boxesAt = layouts.map((at): Record<MapCity["nameSide"], Box> => {
      const { x, y } = at[index];
      return {
        below: { left: x - width / 2, right: x + width / 2, top: y + reach, bottom: y + reach + height },
        above: { left: x - width / 2, right: x + width / 2, top: y - reach - height, bottom: y - reach },
        right: { left: x + reach, right: x + reach + width, top: y - height / 2, bottom: y + height / 2 },
        left: { left: x - reach - width, right: x - reach, top: y - height / 2, bottom: y + height / 2 },
      };
    });
    const free = (side: MapCity["nameSide"]) =>
      boxesAt.every((boxes, l) =>
        !discs[l].some((disc, other) => other !== index && overlaps(boxes[side], disc)) &&
        !taken[l].some((box) => overlaps(boxes[side], box)));
    const side = SIDES.find(free) ?? "below";
    boxesAt.forEach((boxes, l) => taken[l].push(boxes[side]));
    return side;
  });
}

type Place = { latitude: number; longitude: number };

export type MapPartner = {
  id: string;
  name: string;
  isStore?: boolean;
  city: string | null;
  imageUrl: string;
  href: string;
  latitude?: number | null;
  longitude?: number | null;
};

export type MapCity = {
  name: string;
  /** Percentages of the map's own width and height. */
  x: number;
  y: number;
  /** Where its name goes, so it covers no other circle or name. */
  nameSide: "below" | "above" | "left" | "right";
  /** Circle size, from the number of partners. */
  tier: Tier;
  /** Pixels the circle moves from its real spot so it covers no other, per layout. */
  nudge: Record<Layout, { x: number; y: number }>;
  /** The gyms page with only this city. */
  href: string;
  partners: MapPartner[];
};

const distance = (a: Place, b: Place) => Math.hypot(a.latitude - b.latitude, (a.longitude - b.longitude) * 0.76);
const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
const mostUsed = (names: string[]) => {
  const uses = (name: string) => names.filter((other) => other === name).length;
  return names.reduce((a, b) => (uses(b) > uses(a) ? b : a), names[0] ?? "");
};

export function groupByCity(partners: MapPartner[], gymsHref: string): MapCity[] {
  const cities = new Map<string, (MapPartner & Place)[]>();
  for (const partner of partners) {
    const { latitude, longitude } = partner;
    if (!latitude || !longitude) continue;
    if (latitude < AREA.south || latitude > AREA.north || longitude < AREA.west || longitude > AREA.east) continue;
    const located = { ...partner, latitude, longitude };
    const named = partner.city && BAKU_NEIGHBOURS.has(partner.city) ? partner.city : null;
    const nearer = distance(located, SUMGAIT) < distance(located, BAKU) ? "Sumqayıt" : "Bakı";
    const key = named ?? (distance(located, nearer === "Bakı" ? BAKU : SUMGAIT) < ABSHERON_DEGREES ? nearer : (partner.city ?? partner.name));
    cities.set(key, [...(cities.get(key) ?? []), located]);
  }
  // A partner without a pin on the map still counts in its city.
  for (const partner of partners) {
    if (partner.latitude && partner.longitude) continue;
    const here = [...cities].find(([key, list]) => key === partner.city || list.some((p) => p.city === partner.city));
    here?.[1].push(partner as MapPartner & Place);
  }

  // Biggest first: it stays where it is, and its name is placed first.
  const groups = [...cities]
    .map(([key, here]) => {
      const located = here.filter((p) => p.latitude && p.longitude);
      const name = key === "Bakı" || BAKU_NEIGHBOURS.has(key) ? key : mostUsed(here.flatMap((partner) => partner.city ?? []));
      const count = here.length;
      return {
        name,
        href: `${gymsHref}?city=${encodeURIComponent(name)}`,
        x: ((average(located.map((p) => p.longitude)) - AREA.west) / (AREA.east - AREA.west)) * 100,
        y: ((AREA.north - average(located.map((p) => p.latitude))) / (AREA.north - AREA.south)) * 100,
        tier: (count >= TIER_FROM.lg ? "lg" : count >= TIER_FROM.md ? "md" : "sm") as Tier,
        partners: here as MapPartner[],
      };
    })
    .sort((a, b) => b.partners.length - a.partners.length);

  const layout = (width: number, size: (tier: Tier) => number) => {
    const real = groups.map((group) => ({ x: (group.x / 100) * width, y: (group.y / 100) * (width / MAP_RATIO) }));
    const placed = spread(groups.map((group, i) => ({ ...real[i], size: size(group.tier), fixed: i === 0 })));
    return { real, placed };
  };
  const nudges = Object.fromEntries(
    (Object.keys(LAYOUTS) as Layout[]).map((key) => {
      const { real, placed } = layout(LAYOUTS[key], (tier) => SIZE[tier][key === "phone" ? "phone" : "desktop"]);
      return [key, placed.map((spot, i) => ({ x: spot.x - real[i].x, y: spot.y - real[i].y }))];
    }),
  ) as Record<Layout, { x: number; y: number }[]>;
  // Names show from tablets up; circles move differently on wide desktops, so a side must be free in both layouts.
  const tablet = layout(LAYOUTS.tablet, (tier) => SIZE[tier].desktop).placed;
  const desktop = layout(LAYOUTS.desktop, (tier) => SIZE[tier].desktop).placed;
  const sides = placeNames(
    groups.map((group, i) => ({ ...tablet[i], size: SIZE[group.tier].desktop, tier: group.tier, name: group.name })),
    [desktop],
  );

  return groups.map((group, i) => ({
    ...group,
    nameSide: sides[i],
    nudge: { phone: nudges.phone[i], tablet: nudges.tablet[i], desktop: nudges.desktop[i] },
  }));
}
