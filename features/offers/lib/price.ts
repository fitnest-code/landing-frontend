/** Whole manats stay whole; a price with qəpik keeps it ("49.9"). */
export function formatManat(value: number): string {
  return String(Math.round(value * 100) / 100);
}
