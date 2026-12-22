"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, motion, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { useI18n } from "@/lib/i18n/provider";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const SLIDE_SECONDS = 6.5;

const CampaignSlider = ({ showHemreylik }: { showHemreylik: boolean }) => {
  const { t: messages, locale } = useI18n();
  const t = messages.hemreylik;
  const [active, setActive] = useState(0);
  const highlightId = useId();
  const reduceMotion = useReducedMotion();

  const slides = [
    {
      id: "hemreylik",
      href: "/hemreylik",
      image: "/images/hemreylik/slide-hemreylik.webp",
      background: "bg-[#02305d]",
      title: t.title,
      subtitle: t.subtitle,
      tab: t.tabs.hemreylik,
      light: false,
    },
    {
      id: "bol-ode",
      href: "/payment-options/birbank",
      image: "/images/hemreylik/slide-birbank-bol-ode.webp",
      background: "bg-[#440d54]",
      title: t.slides.bolOdeTitle,
      subtitle: t.slides.bolOdeSubtitle,
      tab: t.tabs.bolOde,
      light: false,
    },
    {
      id: "abb",
      href: "/payment-options/abb",
      image: "/images/hemreylik/slide-abb.webp",
      background: "bg-[#0041b4]",
      title: t.slides.abbTitle,
      subtitle: t.slides.abbSubtitle,
      tab: t.tabs.abb,
      light: false,
    },
    {
      id: "birbank-card",
      href: "/payment-options/birbank",
      image: "/images/hemreylik/slide-birbank-card.webp",
      background: "bg-[#fdf6fc]",
      title: t.slides.cardTitle,
      subtitle: "",
      tab: t.tabs.card,
      light: true,
    },
  ].filter((slide) => showHemreylik || slide.id !== "hemreylik");

  // One line for all campaigns: each slide fills its own share of the width.
  const progress = useMotionValue(0);
  const fill = useRef<ReturnType<typeof animate> | null>(null);
  const paused = useRef(false);
  const count = slides.length;

  useEffect(() => {
    const start = active / count;
    const end = (active + 1) / count;
    if (reduceMotion) {
      progress.set(end);
      return;
    }
    const run = () => {
      fill.current = animate(progress, end, {
        duration: SLIDE_SECONDS,
        ease: "linear",
        onComplete: () => setActive((active + 1) % count),
      });
      if (paused.current) fill.current.pause();
    };
    // After the last campaign the line starts over instead of running backwards.
    if (active === 0 && progress.get() > 0.999) progress.set(0);
    // Already there when the previous slide just finished; otherwise a tab was clicked.
    const glide =
      Math.abs(progress.get() - start) < 0.001
        ? null
        : animate(progress, start, { duration: 0.6, ease: "easeInOut", onComplete: run });
    if (!glide) run();

    return () => {
      glide?.stop();
      fill.current?.stop();
      fill.current = null;
    };
  }, [active, count, progress, reduceMotion]);

  const setPaused = (value: boolean) => {
    paused.current = value;
    if (value) fill.current?.pause();
    else fill.current?.play();
  };

  const section = useRef<HTMLElement>(null);
  const onScreen = useInView(section, { amount: 0.25 });
  useEffect(() => setPaused(!onScreen), [onScreen]);

  return (
    <section ref={section} className="flex flex-col gap-3 px-(--fn-edge)">
      <div
        className="grid overflow-hidden rounded-3xl"
        onPointerEnter={(event) => event.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={(event) => event.target.matches(":focus-visible") && setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {slides.map((slide, index) => (
          <Link
            key={slide.id}
            href={addLocaleToPathname(slide.href, locale)}
            inert={index !== active}
            className={cn(
              "relative col-start-1 row-start-1 flex flex-col transition-opacity duration-500 lg:h-[clamp(400px,37vw,780px)] lg:justify-center",
              slide.background,
              index === active ? "opacity-100" : "opacity-0",
            )}
          >
            <Image
              src={slide.image}
              alt=""
              width={1920}
              height={799}
              // Below 1024px the height is fixed (300px or 220px) and the width follows from it.
              sizes="(min-width: 1024px) 100vw, (min-width: 640px) max(100vw, 721px), max(100vw, 529px)"
              className={cn(
                "h-[220px] w-full object-cover object-right transition-transform duration-[6500ms] ease-out sm:h-[300px] lg:absolute lg:inset-0 lg:h-full lg:object-center",
                index === active && "motion-safe:scale-[1.03]",
              )}
            />
            <div className="relative z-10 flex flex-1 flex-col items-start gap-4 p-6 md:p-10 lg:max-w-[50%] lg:flex-none xl:px-16">
              <h2
                className={cn(
                  "text-[2rem] leading-[1.15] text-balance whitespace-pre-line md:text-5xl",
                  slide.light ? "text-brand-navy" : "text-white",
                )}
              >
                {slide.title.split("**").map((part, partIndex) =>
                  partIndex % 2 ? (
                    <span key={partIndex} className="text-[#f24fd1]">
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )}
              </h2>
              {slide.subtitle ? (
                <p className="max-w-md text-base leading-7 whitespace-pre-line text-white/90 md:text-lg">
                  {slide.subtitle}
                </p>
              ) : null}
              <span
                className={cn(
                  "mt-auto inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold transition-colors lg:mt-4",
                  slide.light
                    ? "bg-brand text-white hover:bg-cyan hover:text-brand"
                    : "bg-white text-brand hover:bg-cyan",
                )}
              >
                {messages.paymentOptions.learnMore}
                <ArrowUpRightIcon aria-hidden weight="bold" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="relative flex overflow-hidden rounded-2xl bg-black/[0.04] md:p-1.5 md:pb-2.5 dark:bg-white/5">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={slide.tab}
            aria-current={index === active}
            onClick={() => setActive(index)}
            className={cn(
              "relative flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan md:min-h-14 lg:text-base",
              index === active ? "text-heading" : "text-desc-2 hover:text-heading dark:text-title",
            )}
          >
            {index === active && (
              <motion.span
                layoutId={highlightId}
                transition={
                  reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }
                }
                className="absolute inset-0 rounded-xl bg-surface shadow-sm max-md:hidden dark:bg-white/10"
              />
            )}
            <span className="relative hidden leading-5 md:block">{slide.tab}</span>
          </button>
        ))}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-heading/10 max-md:inset-x-4 max-md:top-1/2 max-md:bottom-auto max-md:-translate-y-1/2 max-md:overflow-hidden max-md:rounded-full"
        >
          <motion.span style={{ scaleX: progress }} className="block h-full origin-left bg-cyan" />
        </span>
      </div>
    </section>
  );
};

export default CampaignSlider;
