/** The area drawn in public/images/partner/azerbaijan-dots.svg, in degrees. */
const AREA = { west: 44.7, east: 50.5, south: 38.35, north: 41.95 };
export const MAP_RATIO = 1000 / 813;

/**
 * Around Baku the city of a partner is often a district or a suburb, so there the nearer of these
 * two counts. Elsewhere the partner's own city does.
 */
const BAKU = { latitude: 40.409, longitude: 49.867 };
const SUMGAIT = { latitude: 40.589, longitude: 49.668 };
const ABSHERON_DEGREES = 0.5;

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
  /** Sumgait's name goes above its number, because Baku is right below it. */
  nameAbove: boolean;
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
  const cities = new Map<Place | string, (MapPartner & Place)[]>();
  for (const partner of partners) {
    const { latitude, longitude } = partner;
    if (!latitude || !longitude) continue;
    if (latitude < AREA.south || latitude > AREA.north || longitude < AREA.west || longitude > AREA.east) continue;
    const located = { ...partner, latitude, longitude };
    const nearer = distance(located, SUMGAIT) < distance(located, BAKU) ? SUMGAIT : BAKU;
    const key = distance(located, nearer) < ABSHERON_DEGREES ? nearer : (partner.city ?? partner.name);
    cities.set(key, [...(cities.get(key) ?? []), located]);
  }

  const groups = [...cities].map(([key, here]) => {
    const center =
      typeof key === "string"
        ? { latitude: average(here.map((p) => p.latitude)), longitude: average(here.map((p) => p.longitude)) }
        : key;
    const name = mostUsed(here.flatMap((partner) => partner.city ?? []));
    return {
      name,
      href: `${gymsHref}?city=${encodeURIComponent(name)}`,
      x: ((center.longitude - AREA.west) / (AREA.east - AREA.west)) * 100,
      y: ((AREA.north - center.latitude) / (AREA.north - AREA.south)) * 100,
      nameAbove: key === SUMGAIT,
      partners: here as MapPartner[],
    };
  });
  // A partner without a pin on the map still counts in its city.
  for (const partner of partners) {
    if (!partner.latitude || !partner.longitude) groups.find((group) => group.name === partner.city)?.partners.push(partner);
  }
  return groups;
}
