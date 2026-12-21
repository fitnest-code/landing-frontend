import type { Locale } from "@/lib/i18n/config";

export function formatLegalUpdatedAt(
  value: string | null | undefined,
  locale: Locale,
): string | null {
  const raw = value?.trim();
  if (!raw) return null;

  const match = raw.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return raw;

  const date = new Date(
    Date.UTC(Number(match[3]), Number(match[2]) - 1, Number(match[1])),
  );
  if (Number.isNaN(date.getTime())) return raw;

  const localeTag = locale === "az" ? "az-AZ" : locale === "ru" ? "ru-RU" : "en-GB";
  return new Intl.DateTimeFormat(localeTag, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
