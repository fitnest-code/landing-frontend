"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "next-themes";

/** Phones show only the middle of the wide picture, so they get a narrow file. */
const PHONE = "(max-width: 639px)";

/** First frame of the clip. It is in the page itself, so it shows before any script runs. */
const Poster = ({ name, className, ...img }: { name: string } & React.ComponentProps<"img">) => (
  <picture className={className}>
    <source media={PHONE} srcSet={`/videos/${name}-phone.webp`} />
    <img {...img} src={`/videos/${name}.webp`} alt="" className="absolute inset-0 size-full object-cover" />
  </picture>
);

const HeroVideo = ({
  pauseLabel,
  playLabel,
}: {
  pauseLabel: string;
  playLabel: string;
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const onScreen = useInView(box);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const { resolvedTheme } = useTheme();
  // The clip waits until the page has loaded, so it never competes with it. Undefined = not yet.
  const [size, setSize] = useState<"" | "-phone">();
  // One continuous clip per theme (Pexels, free licence): a walk through a gym at night, treadmills by windows by day.
  const clip = resolvedTheme === "dark" ? "hero-walk" : "hero-window";
  const src = size === undefined ? undefined : `/videos/${clip}${size}.mp4`;
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  // Parallax: the video drifts and zooms slightly while the hero scrolls away.
  const y = useTransform(scrollY, [0, 800], [0, 120]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.12]);

  useEffect(() => {
    const start = () => setSize(window.matchMedia(PHONE).matches ? "-phone" : "");
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Autoplay can be refused (e.g. low power mode); the poster and play button remain.
    if (!onScreen) ref.current?.pause();
    else if (!stopped.current) ref.current?.play().catch(() => {});
  }, [src, onScreen]);

  const Icon = playing ? PauseIcon : PlayIcon;

  return (
    <>
      <motion.div
        ref={box}
        aria-hidden
        style={reduceMotion ? undefined : { y, scale }}
        className="absolute inset-0 -z-20"
      >
        <Poster name="hero-window-poster" fetchPriority="high" className="dark:hidden" />
        {/* Hidden and lazy: downloaded only in the dark theme. */}
        <Poster name="hero-walk-poster" loading="lazy" className="hidden dark:block" />
        {src && (
          <video
            key={src}
            ref={ref}
            src={src}
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 size-full object-cover"
          />
        )}
      </motion.div>
      <button
        type="button"
        aria-label={playing ? pauseLabel : playLabel}
        onClick={() => {
          stopped.current = playing;
          if (playing) ref.current?.pause();
          else ref.current?.play().catch(() => {});
        }}
        className="absolute top-[5.5rem] right-4 flex lg:top-1/2 size-10 cursor-pointer items-center justify-center rounded-xl border border-white/50 bg-black/30 text-white hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-white"
      >
        <Icon weight="fill" className="size-4" />
      </button>
    </>
  );
};

export default HeroVideo;
