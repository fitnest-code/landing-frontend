"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/** The app screen that proves each value, in the order of the texts. */
const SCREENS = ["home", "payment", "scan", "gyms"];

/** The values as a list; the one pointed at or tapped opens and puts its screen on the phone. */
const ValuesShowcase = ({ values }: { values: { title: string; text: string }[] }) => {
  const [active, setActive] = useState(0);

  return (
    <div className="grid overflow-hidden rounded-3xl border border-border-muted bg-surface lg:grid-cols-2">
      <div className="relative isolate h-[26rem] overflow-hidden bg-[linear-gradient(150deg,#011729,#0a2a47_50%,#14527a)] sm:h-[32rem] lg:order-last lg:h-[42rem]">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_60%_85%,rgb(0_219_219/0.45),transparent_60%)]"
        />
        {SCREENS.map((screen, index) => (
          <Image
            key={screen}
            src={`/images/phones/${screen}.webp`}
            alt=""
            width={713}
            height={1155}
            unoptimized
            className={cn(
              "absolute top-10 left-1/2 w-72 -translate-x-1/2 drop-shadow-[16px_20px_28px_rgb(0_0_0/0.45)] transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none sm:w-[23rem] lg:top-16 lg:w-[25rem] xl:w-[28rem]",
              index === active ? "opacity-100" : "translate-y-6 opacity-0",
            )}
          />
        ))}
      </div>
      <ul className="flex flex-col justify-center p-6 md:p-10 lg:p-14">
        {values.map(({ title, text }, index) => {
          const open = index === active;
          return (
            <li
              key={title}
              onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
              className="relative border-b border-border-muted py-6 last:border-b-0 has-focus-visible:outline-2 has-focus-visible:outline-cyan md:py-7"
            >
              <h3
                className={cn(
                  "text-2xl font-medium transition-colors duration-300 md:text-[2rem] md:leading-tight",
                  open ? "text-heading" : "text-heading/65",
                )}
              >
                {/* The whole row is the button. */}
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
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <p className="max-w-md overflow-hidden text-base leading-7 text-pretty text-desc-2 md:text-lg dark:text-title">
                  <span className="block pt-3">{text}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ValuesShowcase;
