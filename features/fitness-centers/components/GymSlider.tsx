"use client";

import TitleReveal from "@/components/animation/TitleReveal";
import type { LandingGymWithPhoto } from "@/lib/api/landing-v2";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import GymPosterCard from "./GymPosterCard";

type GymSliderProps = {
  gyms: LandingGymWithPhoto[];
  eyebrow?: string;
  title: string;
  description?: string;
  titleAs?: "h1" | "h2";
  centered?: boolean;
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
      </div>

      {/* Runs edge to edge, so cards enter and leave at the sides of the screen. */}
      <div className="mx-[calc(50%-50vw)] -my-8 overflow-hidden mask-[linear-gradient(to_right,transparent,rgb(0_0_0/0.6)_3%,black_7%,black_93%,rgb(0_0_0/0.6)_97%,transparent)] py-8 motion-reduce:overflow-x-auto motion-reduce:mask-none">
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
                <GymPosterCard
                  gym={gym}
                  tabIndex={isCopy ? -1 : undefined}
                  href={addLocaleToPathname(`/fitness-centers/${gym.gymId}`, locale)}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default GymSlider;
