"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import RemoteImage from "./RemoteImage";

/** Fills the picture box of a list card: a pulsing placeholder until the picture has loaded, then it fades in. */
const CardPicture = ({ src, sizes = "192px" }: { src?: string | null; sizes?: string }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <span aria-hidden className="absolute inset-0 animate-pulse bg-black/[0.06] motion-reduce:animate-none dark:bg-white/[0.08]" />}
      <RemoteImage
        src={src || ""}
        alt=""
        fill
        onLoad={() => setLoaded(true)}
        className={cn(
          "object-cover transition-[scale,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-105",
          !loaded && "opacity-0",
        )}
        sizes={sizes}
      />
    </>
  );
};

export default CardPicture;
