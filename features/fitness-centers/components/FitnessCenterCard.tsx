import Link from "next/link";
import { ArrowUpRightIcon, MapPinIcon } from "@phosphor-icons/react/ssr";
import RemoteImage from "@/components/common/RemoteImage";
import MembershipBadge from "@/features/home/components/MembershipBadge";
import type { LandingGymV2 } from "@/lib/api/landing-v2";
import { cn } from "@/lib/utils";

type FitnessCenterCardProps = {
  gym: LandingGymV2;
  href: string;
  className?: string;
};

const FitnessCenterCard = ({ gym, href, className }: FitnessCenterCardProps) => (
  <Link
    href={href}
    className={cn(
      // Same frame as the pricing cards.
      "group flex h-full gap-4 rounded-3xl border border-border-muted bg-surface p-2.5 pl-5 shadow-[0_12px_32px_rgba(2,22,42,0.06)] transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_28px_56px_rgba(2,22,42,0.14)] focus-visible:outline-2 focus-visible:outline-cyan motion-safe:hover:-translate-y-1 dark:bg-page dark:hover:bg-surface",
      className,
    )}
  >
    <div className="flex min-w-0 flex-1 flex-col items-start gap-1 py-2.5">
      <p className="max-w-full truncate text-sm text-turquoise">{gym.category || " "}</p>
      <h3 className="line-clamp-2 text-xl leading-snug text-heading">
        {gym.name}
      </h3>
      <p className="flex max-w-full items-center gap-1.5 text-sm text-title">
        <MapPinIcon size={16} className="shrink-0" />
        <span className="truncate">{[gym.rayon, gym.city].filter(Boolean).join(", ") || gym.location || "-"}</span>
      </p>
      <MembershipBadge tier={gym.minEntryMembership} showDiscount={false} className="mt-auto" />
    </div>
    <div className="relative min-h-40 w-32 shrink-0 max-[359px]:w-24 overflow-hidden rounded-[1.125rem] bg-page sm:w-48">
      <RemoteImage
        src={gym.coverImageUrl || ""}
        alt=""
        fill
        className="object-cover transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-105"
        sizes="192px"
      />
      <span className="absolute right-2.5 bottom-2.5 flex size-10 translate-y-2 items-center justify-center rounded-full bg-cyan text-brand opacity-0 transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <ArrowUpRightIcon size={18} weight="bold" aria-hidden />
      </span>
    </div>
  </Link>
);

export default FitnessCenterCard;
