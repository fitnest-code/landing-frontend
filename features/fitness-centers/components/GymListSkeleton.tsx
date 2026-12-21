import { cn } from "@/lib/utils";

const line = "rounded-full bg-black/[0.06] dark:bg-white/[0.08]";

/** Cards with their name, lines, plan and picture in place, the size of the real ones, so the page does not jump. */
const GymListSkeleton = ({ stores = false }: { stores?: boolean }) => (
  <div className="grid gap-5 lg:grid-cols-2" aria-hidden>
    {Array.from({ length: 6 }, (_, index) => (
      <div
        key={index}
        style={{ animationDelay: `${index * 90}ms` }}
        className={cn(
          "flex animate-pulse gap-4 rounded-3xl border border-border-muted bg-surface p-2.5 pl-5 motion-reduce:animate-none dark:bg-page",
          stores ? "h-[234px] sm:h-64" : "h-45.5",
        )}
      >
        <div className="flex min-w-0 flex-1 flex-col items-start py-2.5">
          {!stores && <div className={cn(line, "mb-2.5 h-3.5 w-20")} />}
          <div className={cn(line, "mt-1 h-5 w-3/5")} />
          <div className={cn(line, "mt-3 h-3.5 w-4/5 max-w-64")} />
          {stores && (
            <>
              <div className={cn(line, "mt-3 h-3.5 w-28")} />
              <div className={cn(line, "mt-auto h-7 w-32")} />
            </>
          )}
          <div className={cn(line, stores ? "mt-3 h-10 w-44 max-w-full rounded-xl" : "mt-auto h-7 w-24")} />
        </div>
        <div
          className={cn(
            line,
            "shrink-0 rounded-[1.125rem] sm:w-48",
            stores ? "w-28 max-sm:aspect-square max-sm:self-start" : "w-32 max-[359px]:w-24",
          )}
        />
      </div>
    ))}
  </div>
);

export default GymListSkeleton;
