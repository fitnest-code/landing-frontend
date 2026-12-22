"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type WhyPanel = {
  title: string;
  desc: string;
  /** A wide picture, so the panel only uncovers more of it as it opens. */
  photo: { src: string; focus: string };
  /** Puts the text on the right side of the panel. */
  alignRight?: boolean;
};

/** Tall photos side by side (stacked on phones); the one pointed at or tapped opens and shows its text. */
const WhyPanels = ({ cards }: { cards: WhyPanel[] }) => {
  const [active, setActive] = useState(0);

  return (
    <div className="flex h-[640px] flex-col gap-3 lg:h-[540px] lg:flex-row">
      {cards.map(({ title, desc, photo, alignRight }, index) => {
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
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 820px, 100vw"
              className={cn("-z-20 object-cover", photo.focus)}
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-brand-navy/90 via-brand-navy/30 to-brand-navy/10" />
            <div className={cn("absolute inset-x-0 bottom-0 p-5 lg:p-7 lg:max-xl:p-4", alignRight && "text-right")}>
              <h3 className="text-xl leading-tight font-medium lg:max-xl:text-lg xl:text-2xl">
                {/* The whole panel is the button. */}
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActive(index)}
                  className="cursor-pointer [text-align:inherit] outline-none after:absolute after:inset-0"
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
                  <p
                    className={cn(
                      "w-[min(20rem,calc(100vw-5rem))] pt-2 text-base leading-6 text-white/85",
                      alignRight && "float-right",
                    )}
                  >
                    {desc}
                  </p>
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
