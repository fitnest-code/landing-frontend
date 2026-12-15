"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "next-themes";

const HeroVideo = ({
  pauseLabel,
  playLabel,
}: {
  pauseLabel: string;
  playLabel: string;
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const { resolvedTheme } = useTheme();
  // The theme is unknown on the server, so wait for it and download only one clip.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const suffix = resolvedTheme === "dark" ? "" : "-light";
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  // Parallax: the video drifts and zooms slightly while the hero scrolls away.
  const y = useTransform(scrollY, [0, 800], [0, 120]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.12]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Autoplay can be refused (e.g. low power mode); the poster and play button remain.
    ref.current?.play().catch(() => {});
  }, [mounted, suffix]);

  const Icon = playing ? PauseIcon : PlayIcon;

  return (
    <>
      {mounted && (
        <motion.video
          style={reduceMotion ? undefined : { y, scale }}
          key={suffix}
          ref={ref}
          src={`/videos/hero-loop${suffix}.mp4`}
          poster={`/videos/hero-poster${suffix}.jpg`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      )}
      <button
        type="button"
        aria-label={playing ? pauseLabel : playLabel}
        onClick={() =>
          playing ? ref.current?.pause() : ref.current?.play().catch(() => {})
        }
        className="absolute top-[5.5rem] right-4 flex lg:top-1/2 size-10 cursor-pointer items-center justify-center rounded-xl border border-white/50 bg-black/30 text-white hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-white"
      >
        <Icon weight="fill" className="size-4" />
      </button>
    </>
  );
};

export default HeroVideo;
