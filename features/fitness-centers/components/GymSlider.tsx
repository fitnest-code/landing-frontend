"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowBendDownRightIcon, ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import RemoteImage from "@/components/common/RemoteImage";
import MembershipBadge from "@/features/home/components/MembershipBadge";
import { gymImageSrc } from "@/lib/api/landing";
import type { LandingGymV2 } from "@/lib/api/landing-v2";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";

type GymSliderProps = {
  gyms: LandingGymV2[];
  eyebrow?: string;
  title: string;
  description?: string;
  titleAs?: "h1" | "h2";
  /** Extra control next to the arrows. */
  action?: React.ReactNode;
};

const arrow =
  "flex size-11 items-center justify-center rounded-xl border border-border-muted bg-surface text-heading transition-colors hover:border-cyan hover:bg-cyan hover:text-brand";

const GymSlider = ({
  gyms,
  eyebrow,
  title,
  description,
  titleAs: Title = "h1",
  action,
}: GymSliderProps) => {
  const { t, locale } = useI18n();
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start" }, [
    // Stays still for visitors who asked for reduced motion.
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
      breakpoints: { "(prefers-reduced-motion: reduce)": { active: false } },
    }),
  ]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () =>
      setProgress((api.selectedScrollSnap() + 1) / api.scrollSnapList().length);
    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          {eyebrow && (
            <p className="flex items-center gap-2 text-sm text-heading">
              <span className="size-2 rounded-full bg-cyan" />
              {eyebrow}
            </p>
          )}
          <Title className="text-[2rem] leading-[1.15] text-heading md:text-5xl">{title}</Title>
          {description && <p className="max-w-xl text-base leading-7 text-title">{description}</p>}
        </div>
        <div className="flex items-center gap-4">
          {action}
          {gyms.length > 1 && (
          <div className="flex gap-2">
            <button type="button" className={arrow} aria-label={t.centers.previousGym} onClick={() => api?.scrollPrev()}>
              <ArrowLeftIcon size={18} />
            </button>
            <button type="button" className={arrow} aria-label={t.centers.nextGym} onClick={() => api?.scrollNext()}>
              <ArrowRightIcon size={18} />
            </button>
          </div>
          )}
        </div>
      </div>

      <div ref={ref} className="-my-4 overflow-hidden py-4">
        <ul className="-ml-4 flex">
          {gyms.map((gym) => (
            <li key={gym.gymId} className="min-w-0 shrink-0 basis-4/5 pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <Link
                href={addLocaleToPathname(`/fitness-centers/${gym.gymId}`, locale)}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-border-muted bg-surface p-2 transition-all duration-300 ease-out hover:border-cyan hover:shadow-[0_8px_16px_rgba(0,157,166,0.18)] motion-safe:hover:-translate-y-1.5"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl bg-page">
                  <RemoteImage
                    src={gymImageSrc(gym.coverImageUrl || "")}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 80vw, (max-width: 1280px) 33vw, 300px"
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
          ))}
        </ul>
      </div>

      <div aria-hidden className="h-0.5 w-full bg-border-muted">
        <div className="h-full bg-cyan transition-[width] duration-500" style={{ width: `${progress * 100}%` }} />
      </div>
    </div>
  );
};

export default GymSlider;
