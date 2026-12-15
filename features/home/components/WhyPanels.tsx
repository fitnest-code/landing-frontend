"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/** In the order of the texts. Wide pictures, so a panel only uncovers more of its picture as it opens. */
const PHOTOS = [
  { src: "/images/home/why-scan-to-enter.webp", focus: "object-[22%_50%]" },
  { src: "/images/coach-about-hero.webp", focus: "object-[60%_50%]" },
  { src: "/images/home/why-nearby-gyms.webp", focus: "object-[48%_46%]" },
  { src: "/images/wellness.png", focus: "object-[68%_50%]" },
];

/** Tall photos side by side (stacked on phones); the one pointed at or tapped opens and shows its text. */
const WhyPanels = ({ cards }: { cards: { title: string; desc: string }[] }) => {
  const [active, setActive] = useState(0);

  return (
    <div className="flex h-[640px] flex-col gap-3 lg:h-[540px] lg:flex-row">
      {cards.map(({ title, desc }, index) => {
        const open = index === active;
        return (
          <article
            key={title}
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
            className={cn(
              "relative isolate min-h-0 min-w-0 basis-0 overflow-hidden rounded-3xl bg-brand-navy text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-cyan motion-reduce:transition-none",
              open ? "grow-[3]" : "grow",
            )}
          >
            <Image
              src={PHOTOS[index].src}
              alt=""
              fill
              sizes="(min-width: 1024px) 820px, 100vw"
              className={cn("-z-20 object-cover", PHOTOS[index].focus)}
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-brand-navy/90 via-brand-navy/30 to-brand-navy/10" />
            <div className="absolute inset-x-0 bottom-0 p-5 lg:p-7">
              <h3 className="text-xl leading-tight font-medium lg:text-2xl">
                {/* The whole panel is the button. */}
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActive(index)}
                  className="cursor-pointer text-left outline-none after:absolute after:inset-0"
                >
                  {title}
                </button>
              </h3>
              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none",
                  open ? "grid-rows-[1fr] opacity-100 delay-150" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  {/* Fixed width, so the lines do not jump while the panel opens. */}
                  <p className="w-[min(20rem,calc(100vw-5rem))] pt-2 text-base leading-6 text-white/85">{desc}</p>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default WhyPanels;
