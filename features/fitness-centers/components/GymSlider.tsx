"use client";

import TitleReveal from "@/components/animation/TitleReveal";
import Link from "next/link";
import { ArrowBendDownRightIcon } from "@phosphor-icons/react";
import RemoteImage from "@/components/common/RemoteImage";
import MembershipBadge from "@/features/home/components/MembershipBadge";
import { gymImageSrc } from "@/lib/api/landing";
import type { LandingGymV2 } from "@/lib/api/landing-v2";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

type GymSliderProps = {
  gyms: LandingGymV2[];
  eyebrow?: string;
  title: string;
  description?: string;
  titleAs?: "h1" | "h2";
  centered?: boolean;
  /** Link shown with the title. */
  action?: React.ReactNode;
};

// One set of cards must be wider than the strip, or the loop would show a gap.
const MIN_CARDS = 12;
const SECONDS_PER_CARD = 5;

const GymSlider = ({
  gyms,
  eyebrow,
  title,
  description,
  titleAs: Title = "h1",
  centered = false,
  action,
}: GymSliderProps) => {
  const { locale } = useI18n();
  const set = Array.from({ length: Math.ceil(MIN_CARDS / (gyms.length || 1)) }, () => gyms).flat();
  // Two equal sets: sliding by one set (-50%) lands on an identical picture.
  const cards = [...set, ...set];

  return (
    <div className={cn("flex flex-col", centered ? "gap-12" : "gap-8")}>
      <div className={cn("flex flex-col", centered ? "items-center gap-6 text-center" : "gap-4")}>
        <div className="flex flex-col gap-3">
          {eyebrow && (
            <p className="flex items-center gap-2 text-sm text-heading">
              <span className="size-2 rounded-full bg-cyan" />
              {eyebrow}
            </p>
          )}
          <Title className="text-[2rem] leading-[1.2] text-heading md:text-5xl">
            {Title === "h1" ? title : <TitleReveal text={title} />}
          </Title>
          {description && <p className="max-w-xl text-base leading-7 text-title">{description}</p>}
        </div>
        {action}
      </div>

      {/* Runs edge to edge, so cards enter and leave at the sides of the screen. */}
      <div className="mx-[calc(50%-50vw)] -my-4 overflow-hidden mask-[linear-gradient(to_right,transparent,rgb(0_0_0/0.6)_3%,black_7%,black_93%,rgb(0_0_0/0.6)_97%,transparent)] py-4 motion-reduce:overflow-x-auto motion-reduce:mask-none">
        <ul
          className="flex w-max animate-marquee hover:[animation-play-state:paused] has-[:focus-visible]:[animation-play-state:paused]"
          style={{ animationDuration: `${set.length * SECONDS_PER_CARD}s` }}
        >
          {cards.map((gym, index) => {
            // Copies stay clickable, but keyboard and screen readers meet each gym once.
            const isCopy = index >= gyms.length;
            return (
              <li
                key={index}
                aria-hidden={isCopy || undefined}
                className={cn("w-72 shrink-0 pr-5 md:w-80", isCopy && "motion-reduce:hidden")}
              >
                <Link
                  tabIndex={isCopy ? -1 : undefined}
                  href={addLocaleToPathname(`/fitness-centers/${gym.gymId}`, locale)}
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-border-muted bg-surface p-2 transition-all duration-300 ease-out hover:border-cyan hover:shadow-[0_8px_16px_rgba(0,157,166,0.18)] motion-safe:hover:-translate-y-1.5"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-page">
                    <RemoteImage
                      src={gymImageSrc(gym.coverImageUrl || "")}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="300px"
                    />
                    <MembershipBadge tier={gym.minEntryMembership} showDiscount={false} className="absolute top-3 left-3" />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-2 pb-2">
                    <div className="min-w-0">
                      <p className="truncate text-base text-heading transition-colors duration-300 group-hover:text-turquoise">
                        {gym.name}
                      </p>
                      <p className="truncate text-sm text-title">
                        {[gym.rayon, gym.city].filter(Boolean).join(", ") || gym.category}
                      </p>
                    </div>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl text-heading transition-colors duration-300 group-hover:bg-cyan group-hover:text-brand">
                      <ArrowBendDownRightIcon size={18} />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default GymSlider;
