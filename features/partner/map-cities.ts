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

/**
 * Baku, Sumgait city and Absheron district (centre Xırdalan, with the settlement Masazır) are separate units,
 * so a partner naming one of them is counted there. They are only 3-25 km apart: each circle starts where its
 * partners are and the small ones move just enough not to cover another (a few km). Sizes are the circles'
 * desktop pixels; on phones the circles and the distances are both halved.
 */
const AROUND_BAKU: Record<string, { size: number; fixed?: boolean; nameSide: MapCity["nameSide"] }> = {
  Bakı: { size: 44, fixed: true, nameSide: "below" },
  Sumqayıt: { size: 28, fixed: true, nameSide: "left" },
  Xırdalan: { size: 20, nameSide: "left" },
  Masazır: { size: 20, nameSide: "left" },
  Abşeron: { size: 20, nameSide: "right" },
};
/** Map width the pixel distances are worked out for: the widest it gets. */
const DESKTOP_WIDTH = 1200;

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
  /** Where its name goes: below the number, or, around Baku, on the side away from Baku. */
  nameSide: "below" | "above" | "left" | "right";
  /** Desktop size in pixels of the circle, for the places around Baku. */
  size?: number;
  /** For those but Baku: where it sits from Baku, in pixels of the desktop map. */
  offset?: { x: number; y: number };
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
    const named = partner.city && partner.city in AROUND_BAKU ? partner.city : null;
    const nearer = distance(located, SUMGAIT) < distance(located, BAKU) ? "Sumqayıt" : "Bakı";
    const key = named ?? (distance(located, nearer === "Bakı" ? BAKU : SUMGAIT) < ABSHERON_DEGREES ? nearer : (partner.city ?? partner.name));
    cities.set(key, [...(cities.get(key) ?? []), located]);
  }

  const toMap = ({ latitude, longitude }: Place) => ({
    x: ((longitude - AREA.west) / (AREA.east - AREA.west)) * 100,
    y: ((AREA.north - latitude) / (AREA.north - AREA.south)) * 100,
  });
  const centerOf = (here: Place[]) => ({
    latitude: average(here.map((p) => p.latitude)),
    longitude: average(here.map((p) => p.longitude)),
  });
  const baku = cities.has("Bakı") ? centerOf(cities.get("Bakı")!) : BAKU;
  const bakuSpot = toMap(baku);

  // Around Baku: real places in desktop pixels from Baku, then apart.
  const pixelsPerLongitude = DESKTOP_WIDTH / (AREA.east - AREA.west);
  const pixelsPerLatitude = DESKTOP_WIDTH / MAP_RATIO / (AREA.north - AREA.south);
  const near = Object.keys(AROUND_BAKU).filter((name) => cities.has(name));
  const placed = spread(
    near.map((name) => {
      const at = centerOf(cities.get(name)!);
      return {
        x: (at.longitude - baku.longitude) * pixelsPerLongitude,
        y: (baku.latitude - at.latitude) * pixelsPerLatitude,
        size: AROUND_BAKU[name].size,
        fixed: AROUND_BAKU[name].fixed,
      };
    }),
  );

  const groups = [...cities].map(([key, here]): MapCity => {
    const around = AROUND_BAKU[key];
    const name = around ? key : mostUsed(here.flatMap((partner) => partner.city ?? []));
    const spot = placed[near.indexOf(key)];
    return {
      name,
      href: `${gymsHref}?city=${encodeURIComponent(name)}`,
      ...(around ? bakuSpot : toMap(centerOf(here))),
      nameSide: around?.nameSide ?? "below",
      size: around?.size,
      offset: around && key !== "Bakı" ? { x: spot.x, y: spot.y } : undefined,
      partners: here as MapPartner[],
    };
  });

  // A partner without a pin on the map still counts in its city.
  for (const partner of partners) {
    if (!partner.latitude || !partner.longitude) groups.find((group) => group.name === partner.city)?.partners.push(partner);
  }
  return groups;
}
