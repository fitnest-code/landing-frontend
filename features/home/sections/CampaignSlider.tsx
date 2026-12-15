"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/common/Container";
import { useI18n } from "@/lib/i18n/provider";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const CampaignSlider = ({ showHemreylik }: { showHemreylik: boolean }) => {
  const { t: messages, locale } = useI18n();
  const t = messages.hemreylik;
  const [active, setActive] = useState(0);

  const slides = [
    {
      id: "hemreylik",
      href: "/hemreylik",
      image: "/images/hemreylik/slide-hemreylik.webp",
      background: "bg-[#02305d]",
      bar: "bg-black/20",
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
      bar: "bg-black/50",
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
      bar: "bg-black/50",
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
      bar: "bg-brand-navy/80",
      title: t.slides.cardTitle,
      subtitle: "",
      tab: t.tabs.card,
      light: true,
    },
  ].filter((slide) => showHemreylik || slide.id !== "hemreylik");

  return (
    <section className="group relative grid overflow-hidden">
      {slides.map((slide, index) => (
        <Link
          key={slide.id}
          href={addLocaleToPathname(slide.href, locale)}
          inert={index !== active}
          className={cn(
            "relative col-start-1 row-start-1 flex flex-col pb-16 transition-opacity duration-500 md:pb-[129px] lg:h-[clamp(426px,41.6vw,800px)] lg:justify-center",
            slide.background,
            index === active ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={slide.image}
            alt=""
            width={1920}
            height={799}
            priority={index === 0}
            sizes="(min-width: 1024px) 100vw, 200vw"
            className="h-[220px] w-full object-cover object-right sm:h-[300px] lg:absolute lg:inset-0 lg:h-full lg:object-center"
          />
          <Container className="relative z-10 py-8 lg:py-0">
            <h2
              className={cn(
                "max-w-[768px] whitespace-pre-line font-manrope text-[28px] font-extrabold leading-[1.3] md:text-[40px] md:leading-[60px] lg:max-w-[45%]",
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
              <p className="mt-4 max-w-[507px] whitespace-pre-line text-base font-medium leading-6 text-white lg:max-w-[38%]">
                {slide.subtitle}
              </p>
            ) : null}
          </Container>
        </Link>
      ))}

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 z-20 transition-colors duration-500",
          slides[active].bar,
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-3 md:h-[129px]">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={slide.tab}
              aria-current={index === active}
              onClick={() => setActive(index)}
              className="flex h-full flex-1 cursor-pointer flex-col items-center justify-center gap-[9px] text-center text-base font-bold leading-6 text-white"
            >
              <span className="hidden max-w-[207px] md:block">{slide.tab}</span>
              <span className="h-0.5 w-full max-w-[133px] overflow-hidden rounded bg-[#7e7e7e]">
                {index === active ? (
                  <span
                    className="block h-full origin-left animate-slide-progress bg-white group-has-[:focus-visible]:[animation-play-state:paused] group-hover:[animation-play-state:paused]"
                    onAnimationEnd={() => setActive((active + 1) % slides.length)}
                  />
                ) : null}
              </span>
            </button>
          ))}
        </Container>
      </div>
    </section>
  );
};

export default CampaignSlider;
