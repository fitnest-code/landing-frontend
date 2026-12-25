import type { Locale } from "@/lib/i18n/config";

/** Day names exactly as the API writes them, Monday first. */
const DAYS: Record<Locale, string[]> = {
  az: ["Bazar ertəsi", "Çərşənbə axşamı", "Çərşənbə", "Cümə axşamı", "Cümə", "Şənbə", "Bazar"],
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  ru: ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"],
};

/** Minutes from the day's midnight; `to` is past 1440 when the gym closes after midnight. */
type Range = { from: number; to: number };
/** The opening ranges of each day, Monday first. */
export type Week = Range[][];

const LINE = /^(.+?)(?: – (.+?))?: (\d\d):(\d\d) - (\d\d):(\d\d)$/;

/**
 * Reads lines such as "Monday – Friday: 09:00 - 23:00".
 * One week normally; two, women's then men's, when the gym separates them: the API sends both lists
 * in a row without a label, so the second starts where the days go back. Null if a line is not understood.
 */
export const parseWorkHours = (lines: string[], locale: Locale): Week[] | null => {
  const weeks: Week[] = [];
  let previousDay = 7;
  for (const line of lines) {
    const match = LINE.exec(line);
    if (!match) return null;
    const first = DAYS[locale].indexOf(match[1]);
    const last = match[2] ? DAYS[locale].indexOf(match[2]) : first;
    if (first < 0 || last < first) return null;
    if (first < previousDay) weeks.push(Array.from({ length: 7 }, () => []));
    previousDay = first;
    const from = Number(match[3]) * 60 + Number(match[4]);
    const to = Number(match[5]) * 60 + Number(match[6]);
    for (let day = first; day <= last; day++) weeks[weeks.length - 1][day].push({ from, to: to > from ? to : to + 1440 });
  }
  if (weeks.length > 2) return null;
  weeks.forEach((week) => week.forEach((ranges) => ranges.sort((a, b) => a.from - b.from)));
  return weeks;
};

export type HoursKind = "general" | "women" | "men";
/** Hours for one kind of visitor; `week` is null when a line is not understood. */
export type HoursGroup = { kind: HoursKind | null; lines: string[]; week: Week | null };

/** The hours the gym has, each with who they are for. Lines without that information keep `kind` null. */
export const hoursGroups = (
  lines: string[],
  byGender: Partial<Record<HoursKind, string[]>> | null | undefined,
  locale: Locale,
): HoursGroup[] => {
  const groups = (["general", "women", "men"] as const).flatMap((kind) => {
    const own = byGender?.[kind] ?? [];
    const weeks = own.length > 0 ? parseWorkHours(own, locale) : null;
    return own.length > 0 ? [{ kind, lines: own, week: weeks?.length === 1 ? weeks[0] : null }] : [];
  });
  if (groups.length > 0) return groups;
  const weeks = parseWorkHours(lines, locale);
  if (weeks?.length === 2) return weeks.map((week, index) => ({ kind: index === 0 ? "women" : "men", lines, week }));
  return lines.length > 0 ? [{ kind: null, lines, week: weeks?.[0] ?? null }] : [];
};

/** Neighbouring days with the same hours share a row. */
export const weekRows = (week: Week) => {
  const rows: { first: number; last: number; ranges: Range[] }[] = [];
  week.forEach((ranges, day) => {
    const row = rows[rows.length - 1];
    if (row && JSON.stringify(row.ranges) === JSON.stringify(ranges)) row.last = day;
    else rows.push({ first: day, last: day, ranges });
  });
  return rows;
};

export const dayRange = (first: number, last: number, locale: Locale) =>
  first === last ? DAYS[locale][first] : `${DAYS[locale][first]} – ${DAYS[locale][last]}`;

export const clock = (minutes: number) =>
  `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** Azerbaijan is UTC+4 all year. */
export const bakuNow = (now: Date) => {
  const baku = new Date(now.getTime() + 4 * 3_600_000);
  return { day: (baku.getUTCDay() + 6) % 7, minute: baku.getUTCHours() * 60 + baku.getUTCMinutes() };
};

/** `until` while open; otherwise `opens` if the gym opens again today. */
export const openStatus = (week: Week, day: number, minute: number): { until?: number; opens?: number } => {
  const today = week[day];
  const overnight = week[(day + 6) % 7].map(({ from, to }) => ({ from: from - 1440, to: to - 1440 }));
  let until: number | undefined;
  // In order, so ranges that touch (18:00-19:00, 19:00-20:00) count as one.
  for (const { from, to } of [...overnight, ...today]) {
    if (from <= (until ?? minute) && to > (until ?? minute)) until = to;
  }
  return until !== undefined ? { until } : { opens: today.find(({ from }) => from > minute)?.from };
};
