/** The area drawn in public/images/partner/azerbaijan-dots.svg, in degrees. */
const AREA = { west: 44.7, east: 50.5, south: 38.35, north: 41.95 };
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
 * but only 10-25 km apart: too close for their numbers on this map. Each gets a small pin where it is, and its
 * number in a column over the sea south-east of Baku, joined by a line. The most eastern pin gets the top
 * number and the most western the lowest, so the lines do not cross.
 */
const ABSHERON_PLACES: Record<string, Place | null> = {
  Sumqayıt: SUMGAIT,
  Masazır: { latitude: 40.487, longitude: 49.759 },
  Xırdalan: { latitude: 40.448, longitude: 49.755 },
  // The district's villages: where its partners are.
  Abşeron: null,
  Bakı: BAKU,
};
/** The column: its longitude, the latitude of its first number, and the step down. */
const COLUMN = { longitude: 50.02, latitude: 40.17, step: 0.21 };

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
  /** Where its name goes: below the number, or right of it in the Absheron column, away from the lines. */
  nameRight: boolean;
  /** An Absheron place: where it really is, in the same percentages, with its number in the column. */
  pin?: { x: number; y: number };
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

const toMap = ({ latitude, longitude }: Place) => ({
  x: ((longitude - AREA.west) / (AREA.east - AREA.west)) * 100,
  y: ((AREA.north - latitude) / (AREA.north - AREA.south)) * 100,
});

export function groupByCity(partners: MapPartner[], gymsHref: string): MapCity[] {
  const cities = new Map<string, (MapPartner & Place)[]>();
  for (const partner of partners) {
    const { latitude, longitude } = partner;
    if (!latitude || !longitude) continue;
    if (latitude < AREA.south || latitude > AREA.north || longitude < AREA.west || longitude > AREA.east) continue;
    const located = { ...partner, latitude, longitude };
    const named = partner.city && partner.city in ABSHERON_PLACES ? partner.city : null;
    const nearer = distance(located, SUMGAIT) < distance(located, BAKU) ? "Sumqayıt" : "Bakı";
    const key = named ?? (distance(located, nearer === "Bakı" ? BAKU : SUMGAIT) < ABSHERON_DEGREES ? nearer : (partner.city ?? partner.name));
    cities.set(key, [...(cities.get(key) ?? []), located]);
  }

  const center = (here: Place[]) => ({
    latitude: average(here.map((p) => p.latitude)),
    longitude: average(here.map((p) => p.longitude)),
  });
  const pinOf = (name: string) => ABSHERON_PLACES[name] ?? center(cities.get(name)!);
  const column = Object.keys(ABSHERON_PLACES)
    .filter((name) => cities.has(name))
    .sort((a, b) => pinOf(b).longitude - pinOf(a).longitude);
  const groups = [...cities].map(([key, here]) => {
    const slot = column.indexOf(key);
    const name = slot >= 0 ? key : mostUsed(here.flatMap((partner) => partner.city ?? []));
    const spot =
      slot >= 0
        ? toMap({ latitude: COLUMN.latitude - slot * COLUMN.step, longitude: COLUMN.longitude })
        : toMap(center(here));
    return {
      name,
      href: `${gymsHref}?city=${encodeURIComponent(name)}`,
      ...spot,
      nameRight: slot >= 0,
      pin: slot >= 0 ? toMap(pinOf(key)) : undefined,
      partners: here as MapPartner[],
    };
  });
  // A partner without a pin on the map still counts in its city.
  for (const partner of partners) {
    if (!partner.latitude || !partner.longitude) groups.find((group) => group.name === partner.city)?.partners.push(partner);
  }
  return groups;
}
