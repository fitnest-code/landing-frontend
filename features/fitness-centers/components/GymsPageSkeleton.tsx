import Container from "@/components/common/Container";
import { cn } from "@/lib/utils";
import GymListSkeleton from "./GymListSkeleton";

const block = "animate-pulse bg-black/[0.04] dark:bg-white/5";

/** The gym list page before its data: title, filters, map, plan tabs and cards in their places. */
const GymsPageSkeleton = ({ stores }: { stores?: boolean }) => (
  <div role="status" aria-label="FitNest">
    <Container className="flex flex-col gap-10 py-12 md:py-16">
      <div className="flex flex-col items-center gap-3">
        <div className={cn(block, "my-1 h-9 w-72 max-w-full rounded-full md:h-12 md:w-[500px]")} />
        <div className={cn(block, "my-8 h-5 w-full max-w-xl rounded-full md:my-[18px]")} />
      </div>
      <div className="flex flex-col gap-6">
        <div className={cn(block, "h-[222px] rounded-2xl md:h-[136px]")} />
        <div className={cn(block, "h-[420px] rounded-3xl md:h-[480px]")} />
        <div className={cn(block, "h-14 w-full rounded-full md:ml-auto md:w-[450px]")} />
        <GymListSkeleton stores={stores} />
      </div>
    </Container>
  </div>
);

export default GymsPageSkeleton;
