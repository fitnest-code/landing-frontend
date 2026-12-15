import Link from "next/link";
import RemoteImage from "@/components/common/RemoteImage";
import MembershipBadge from "@/features/home/components/MembershipBadge";
import { gymImageSrc } from "@/lib/api/landing";
import type { LandingGymWithPhoto } from "@/lib/api/landing-v2";

type GymPosterCardProps = { gym: LandingGymWithPhoto; href: string; tabIndex?: number };

/** The gym itself fills the card; its logo is a small tile beside the name. */
const GymPosterCard = ({ gym, href, tabIndex }: GymPosterCardProps) => {
  const logo = gymImageSrc(gym.coverImageUrl);

  return (
    <Link
      tabIndex={tabIndex}
      href={href}
      className="group relative isolate flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-3xl bg-brand-navy p-4 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cyan"
    >
      <RemoteImage
        src={gym.photoUrl ?? logo}
        alt=""
        fill
        sizes="320px"
        className="-z-20 object-cover transition-[scale] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-106"
      />
      {/* Frosted glass that melts into the photo, so names read well on any picture.
          It reaches past the card: cut exactly at the edge, it leaves a line of sharp photo there. */}
      <span aria-hidden className="absolute -inset-x-4 -bottom-4 -z-10 h-[54%] bg-brand-navy/65 mask-[linear-gradient(to_top,black_45%,rgb(0_0_0/0.75)_60%,rgb(0_0_0/0.25)_80%,transparent)] backdrop-blur-xl" />

      <MembershipBadge tier={gym.minEntryMembership} showDiscount={false} />

      <div className="flex items-center gap-3">
        <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-white">
          <RemoteImage src={logo} alt="" fill sizes="56px" className="object-cover" />
        </span>
        <div className="min-w-0">
          <p className="line-clamp-2 text-lg leading-snug font-medium">{gym.name}</p>
          <p className="truncate text-sm text-white/80">
            {[gym.rayon, gym.city].filter(Boolean).join(", ") || gym.category}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default GymPosterCard;
