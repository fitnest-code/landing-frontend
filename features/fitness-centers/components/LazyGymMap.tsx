"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MapPinIcon } from "@phosphor-icons/react";
import { useI18n } from "@/lib/i18n/provider";
import type { GymMapProps } from "./GymMap";

const BOX_CLASS = "h-[420px] w-full rounded-3xl bg-black/[0.04] md:h-[480px] dark:bg-white/5";
const FIRST_MOVES = ["pointermove", "pointerdown", "scroll", "keydown"];

export const GymMapSkeleton = () => <div aria-hidden className={`${BOX_CLASS} animate-pulse motion-reduce:animate-none`} />;

const GymMap = dynamic<GymMapProps>(() => import("./GymMap"), { ssr: false, loading: GymMapSkeleton });

/** The map library freezes the page for a moment while it starts, so it waits for the visitor's first move. */
const LazyGymMap = (props: GymMapProps) => {
  const { t } = useI18n();
  const [wanted, setWanted] = useState(false);

  useEffect(() => {
    const waiting = new AbortController();
    const start = () => {
      setWanted(true);
      waiting.abort();
    };
    for (const move of FIRST_MOVES) window.addEventListener(move, start, { passive: true, signal: waiting.signal });
    return () => waiting.abort();
  }, []);

  if (wanted) return <GymMap {...props} />;
  return (
    <button type="button" onClick={() => setWanted(true)} className={`${BOX_CLASS} flex cursor-pointer flex-col items-center justify-center gap-2 text-base text-heading`}>
      <MapPinIcon aria-hidden size={28} />
      {t.centers.showMap}
    </button>
  );
};

export default LazyGymMap;
