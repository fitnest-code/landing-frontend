"use client";

import Link from "next/link";
import RemoteImage from "@/components/common/RemoteImage";
import PlanLine, { CardShade } from "@/features/home/components/PlanLine";
import { gymCategory, type LandingGym } from "@/lib/api/landing";
import { useI18n } from "@/lib/i18n/provider";

type GymPosterCardProps = { gym: LandingGym; href: string; tabIndex?: number };

/** The gym itself fills the card; its logo is a small tile beside the name. */
const GymPosterCard = ({ gym, href, tabIndex }: GymPosterCardProps) => {
  const { t } = useI18n();
  const logo = gym.coverImageUrl;

  return (
    <Link
      tabIndex={tabIndex}
      href={href}
      className="group @container relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl bg-brand-navy p-4 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cyan"
    >
      <RemoteImage
        src={gym.photoUrl ?? logo}
        alt=""
        fill
        sizes="320px"
        className="-z-20 object-cover transition-[scale] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-106"
      />
      <div className="absolute inset-0 -z-10">
        <CardShade />
      </div>

      <div className="flex items-center gap-3">
        <span className="relative size-14 shrink-0 @max-3xs:hidden overflow-hidden rounded-xl bg-white">
          <RemoteImage src={logo} alt="" fill sizes="56px" className="object-cover" />
        </span>
        <div className="min-w-0">
          <p className="line-clamp-2 text-lg leading-snug font-medium">{gym.name}</p>
          <p className="truncate text-sm text-white/80">
            {[gym.rayon, gym.city].filter(Boolean).join(", ") || gymCategory(gym)}
          </p>
        </div>
      </div>

      <PlanLine label={t.centers.membership} plans={gym.accessMemberships.map((tier) => ({ tier }))} />
    </Link>
  );
};

export default GymPosterCard;
