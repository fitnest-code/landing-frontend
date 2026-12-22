import type { Locale } from "@/lib/i18n/config";

export function formatLegalUpdatedAt(
  value: string | null | undefined,
  locale: Locale,
): string | null {
  const raw = value?.trim();
  if (!raw) return null;

  const [, day, month, year] = raw.match(/^(\d{2})\/(\d{2})\/(\d{4})$/) ?? [];
  // The API sends either 16/12/2026 or 2026-12-16T10:14:36.
  const isoDay = year ? `${year}-${month}-${day}` : raw.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
  if (!isoDay) return raw;

  const date = new Date(`${isoDay}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return raw;

  const localeTag = locale === "az" ? "az-AZ" : locale === "ru" ? "ru-RU" : "en-GB";
  return new Intl.DateTimeFormat(localeTag, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
