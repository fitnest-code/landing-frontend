import RemoteImage from "@/components/common/RemoteImage";
import { cn } from "@/lib/utils";
import type { MembershipTier } from "./MembershipBadge";
import PlanLine, { CardShade } from "./PlanLine";

type StorePosterCardProps = {
  name: string;
  subtitle: string;
  discounts: { tier: MembershipTier; percent: number }[];
  image: string;
  /** Without one the card is only a picture. */
  href?: string;
  external: boolean;
  tabIndex?: number;
  className?: string;
};

/** The store's photo fills the card; the discounts open on hover. */
const StorePosterCard = ({ name, subtitle, discounts, image, href, external, tabIndex, className }: StorePosterCardProps) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    tabIndex={tabIndex}
    className={cn(
      "group relative block aspect-square overflow-hidden rounded-3xl bg-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan",
      className,
    )}
  >
    {/* Square at the top: in a taller card the text gets its own place under the logo. */}
    <div className="absolute inset-x-0 top-0 aspect-square max-sm:mask-b-from-65%">
      <RemoteImage src={image} alt="" fill className="object-cover" sizes="304px" />
    </div>
    <CardShade />
    <div className="absolute inset-x-0 bottom-0 p-4 text-white md:p-5">
      <p className="truncate text-xl leading-snug font-medium">{name}</p>
      <p className="truncate text-sm text-white/85">{subtitle}</p>
      {discounts.length > 0 && <PlanLine plans={discounts} />}
    </div>
  </a>
);

export default StorePosterCard;
