import { MAP_RATIO, type MapCity } from "./map-cities";

/** Everything here is in percent of the map's width. */
const CELL_WIDTH = 6.8;
/** Six-sided cells with a point on top: each row is three quarters of a cell below the one before. */
const CELL_HEIGHT = (CELL_WIDTH * 2) / Math.sqrt(3);
/** How far a honeycomb may reach over the sides of the map. The page has at least this much room there. */
const OVERHANG = 4;

/** The `count` cells nearest to the city, the city itself first. They move aside only where the map ends. */
export function honeycomb(count: number, city: { x: number; y: number }) {
  const reach = Math.ceil(Math.sqrt(count)) + 1;
  const steps = Array.from({ length: 2 * reach + 1 }, (_, index) => index - reach);
  const cells = steps
    .flatMap((row) => steps.map((column) => ({ x: (column + row / 2) * CELL_WIDTH, y: row * 0.75 * CELL_HEIGHT })))
    .map((cell) => ({ ...cell, distance: Math.round(Math.hypot(cell.x, cell.y) * 1000) }))
    .sort((a, b) => a.distance - b.distance || Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x))
    .slice(0, count);

  const radius = cells[cells.length - 1].distance / 1000 + CELL_HEIGHT / 2;
  const place = (middle: number, from: number, to: number) => Math.min(Math.max(middle, from + radius), to - radius);
  return {
    radius,
    cellWidth: CELL_WIDTH,
    cellHeight: CELL_HEIGHT,
    x: place(city.x, -OVERHANG, 100 + OVERHANG),
    y: place(city.y / MAP_RATIO, 0, 100 / MAP_RATIO),
    cells,
  };
}

/** Half the size of a city's number with its name. */
const MARKER_REACH = 4;

/** Whether the honeycomb of one city lies over the number or the name of another. */
export function covers(open: MapCity, other: MapCity) {
  const { x, y, radius } = honeycomb(open.partners.length + 1, open);
  return Math.hypot(other.x - x, other.y / MAP_RATIO - y) < radius + MARKER_REACH;
}
