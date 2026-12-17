"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import RemoteImage from "@/components/common/RemoteImage";
import { cn } from "@/lib/utils";

type PhotoStripProps = { photos: string[]; name: string; href: string };

/** Photos side by side: swipe them, or pick one from the small pictures. A click on the photo opens the gym. */
const PhotoStrip = ({ photos, name, href }: PhotoStripProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.125rem] bg-page sm:aspect-video lg:aspect-auto lg:min-h-112">
      <div
        ref={trackRef}
        onScroll={({ currentTarget: { scrollLeft, clientWidth } }) => setCurrent(Math.round(scrollLeft / clientWidth))}
        className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {photos.map((photo) => (
          // The button beside the photos is the same link, so the keyboard skips these.
          <Link key={photo} href={href} tabIndex={-1} aria-hidden className="relative h-full w-full shrink-0 snap-center">
            <RemoteImage src={photo} alt="" fill sizes="(min-width: 64rem) 800px, 100vw" className="object-cover" />
          </Link>
        ))}
      </div>
      {photos.length > 1 && (
        <>
          <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-black/60 to-transparent" />
          <div className="absolute inset-x-3 bottom-3 flex justify-center gap-1.5 sm:bottom-4 sm:gap-2">
            {photos.map((photo, index) => (
              <button
                key={photo}
                type="button"
                aria-label={`${name} ${index + 1}`}
                aria-current={index === current}
                onClick={() => trackRef.current?.scrollTo({ left: index * trackRef.current.clientWidth })}
                className={cn(
                  "relative h-11 w-11 cursor-pointer overflow-hidden rounded-lg border-2 transition-[border-color,opacity] duration-300 focus-visible:outline-2 focus-visible:outline-cyan sm:h-14 sm:w-20 sm:rounded-xl",
                  index === current ? "border-white" : "border-transparent opacity-65 hover:opacity-100",
                )}
              >
                <RemoteImage src={photo} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default PhotoStrip;
