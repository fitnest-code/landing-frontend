"use client";

import dynamic from "next/dynamic";
import type { GymMapProps } from "./GymMap";

/** The map library is large and needs a browser, so it loads after the page. */
const LazyGymMap = dynamic<GymMapProps>(() => import("./GymMap"), {
  ssr: false,
  loading: () => <div className="h-[420px] animate-pulse rounded-3xl bg-black/[0.04] md:h-[480px] dark:bg-white/5" />,
});

export default LazyGymMap;
