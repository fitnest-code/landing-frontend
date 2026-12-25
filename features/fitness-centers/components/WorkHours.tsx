import { Clock01Icon } from "@hugeicons/core-free-icons";
import type { LandingGymDetail } from "@/lib/api/landing";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import { cn } from "@/lib/utils";
import { bakuNow, clock, dayRange, hoursGroups, openStatus, weekRows, type HoursGroup } from "../lib/work-hours";
import HoursTabs from "./HoursTabs";
import SectionTitle from "./SectionTitle";

type WorkHoursProps = { lines: string[]; byGender?: LandingGymDetail["workHoursByGender"] };

const WorkHours = async ({ lines, byGender }: WorkHoursProps) => {
  const { messages, locale } = await getMessages();
  const t = messages.centers;
  const groups = hoursGroups(lines, byGender, locale as Locale);
  const { day: today, minute } = bakuNow(new Date());
  // Women's and men's hours differ, so one "open now" would be wrong for someone.
  const main = groups.length === 1 || groups[0]?.kind === "general" ? groups[0]?.week : null;
  const status = main ? openStatus(main, today, minute) : null;
  const open = status?.until !== undefined;

  const panel = ({ week, lines }: HoursGroup) =>
    week ? (
      <ul className="-mx-3 flex flex-col">
        {weekRows(week).map(({ first, last, ranges }, _, rows) => {
          const isToday = rows.length > 1 && today >= first && today <= last;
          return (
            <li
              key={first}
              aria-current={isToday ? "date" : undefined}
              className={cn(
                "flex items-baseline justify-between gap-4 rounded-xl px-3 py-2 text-base",
                isToday ? "bg-cyan/15 text-heading" : "text-title",
              )}
            >
              <span>{rows.length === 1 ? t.everyDay : dayRange(first, last, locale as Locale)}</span>
              {ranges.length > 0 ? (
                <span className="flex flex-wrap justify-end gap-x-5 gap-y-1 text-ink tabular-nums">
                  {ranges.map(({ from, to }) => (
                    <span key={from} className="whitespace-nowrap">
                      {clock(from)} – {clock(to)}
                    </span>
                  ))}
                </span>
              ) : (
                <span>{t.closedDay}</span>
              )}
            </li>
          );
        })}
      </ul>
    ) : (
      <ul className="flex flex-col gap-1.5 text-base text-title">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <SectionTitle icon={Clock01Icon}>{t.workHoursTitle}</SectionTitle>
        {status && (
          <p className={cn("flex items-center gap-2 text-base", open ? "text-heading" : "text-title")}>
            <span aria-hidden className={cn("size-2 rounded-full", open ? "bg-green-500" : "bg-energy")} />
            {status.until !== undefined
              ? t.openUntil.replace("{time}", clock(status.until))
              : status.opens !== undefined
                ? t.opensAt.replace("{time}", clock(status.opens))
                : t.closedNow}
          </p>
        )}
      </div>

      {groups[0]?.kind ? (
        <HoursTabs
          label={t.workHoursTitle}
          tabs={groups.flatMap((group) =>
            group.kind ? [{ kind: group.kind, label: t[group.kind], panel: panel(group) }] : [],
          )}
        />
      ) : (
        groups[0] && panel(groups[0])
      )}
    </>
  );
};

export default WorkHours;
