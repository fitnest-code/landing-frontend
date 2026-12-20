import { cn } from "@/lib/utils";
import { gymCardClass, gymGridClass, heroBoxClass, heroSectionClass, planCardClass } from "../lib/gym-page";

const line = "animate-pulse rounded-full bg-black/[0.06] dark:bg-white/10";
const block = "animate-pulse rounded-3xl bg-black/[0.04] dark:bg-white/5";

/** The gym page before its data: the same boxes in the same places. */
const GymPageSkeleton = () => (
  <div role="status" aria-label="FitNest">
    <div className={heroSectionClass}>
      <div className={heroBoxClass}>
        <div className="mt-auto flex animate-pulse items-center gap-4 md:gap-6">
          <div className="size-16 shrink-0 rounded-2xl bg-white/15 md:size-24 md:rounded-3xl" />
          <div className="flex flex-1 flex-col gap-3">
            <div className="h-7 w-3/4 max-w-md rounded-full bg-white/15 md:h-11" />
            <div className="h-4 w-28 rounded-full bg-white/15" />
          </div>
        </div>
        <div className="h-11 w-44 animate-pulse rounded-xl bg-white/15 lg:hidden" />
        <div className="absolute inset-x-5 bottom-5 h-1 rounded-full bg-white/20 md:inset-x-10 md:bottom-8" />
      </div>
    </div>
    <div className={gymGridClass}>
      <div className={cn(gymCardClass, planCardClass)}>
        <div className={cn(line, "my-1 h-5 w-52")} />
        <div className="grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className={cn(block, "aspect-[1.586]")} />
          ))}
        </div>
      </div>
      <div className={cn(gymCardClass, "flex flex-col divide-y divide-border-muted px-5 md:col-span-2 md:row-start-2 md:px-10 lg:col-span-1 lg:col-start-1 lg:row-span-2 lg:row-start-1")}>
        {["w-1/2", "w-2/3", "w-3/4", "w-full"].map((width) => (
          <div key={width} className="flex flex-col gap-4 py-7">
            <div className={cn(line, "h-5 w-32")} />
            <div className={cn(line, "h-4", width)} />
          </div>
        ))}
      </div>
      <div className={cn(block, "h-[420px] md:h-full md:min-h-[260px] lg:min-h-[340px]")} />
    </div>
  </div>
);

export default GymPageSkeleton;
