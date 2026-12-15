"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  Image02Icon,
  PauseIcon,
  PlayIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import RemoteImage from "@/components/common/RemoteImage";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/lock-body-scroll";
import { cn } from "@/lib/utils";
import { heroBoxClass, heroSectionClass } from "../lib/gym-page";

const roundButton =
  "flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-cyan hover:text-brand focus-visible:outline-2 focus-visible:outline-cyan";

type FitnessGalleryProps = {
  images: string[];
  name: string;
  labels: { all: string; previous: string; next: string; close: string; pause: string; play: string };
};

type GymHeroProps = FitnessGalleryProps & { back: ReactNode; title: ReactNode };

/** The page opens on a gym photo behind the header; it moves on by itself, the line below changes it, a click on it goes full screen. */
const GymHero = ({ images, name, labels, back, title }: GymHeroProps) => {
  const [active, setActive] = useState(0);
  // Large photos are fetched one ahead of the photo on show.
  const [loaded, setLoaded] = useState([0]);
  const [viewing, setViewing] = useState<number | null>(null);
  const [ready, setReady] = useState<number[]>([]);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const next = (active + 1) % images.length;
  // Waits for the next photo, so a slow network never shows an empty one.
  const running = !paused && !hovered && viewing === null && ready.includes(next);

  const load = (index: number) => setLoaded((list) => (list.includes(index) ? list : [...list, index]));
  const show = (index: number) => {
    load(index);
    load((index + 1) % images.length);
    setActive(index);
  };

  return (
    <section className={heroSectionClass}>
      <div className={heroBoxClass}>
        {images.length > 0 && (
          <button
            type="button"
            onClick={() => setViewing(active)}
            aria-label={`${name} ${active + 1}`}
            className="absolute inset-0 -z-10 cursor-zoom-in rounded-3xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cyan"
          >
            {loaded.map((index) => (
              <RemoteImage
                key={images[index]}
                src={images[index]}
                alt=""
                fill
                priority={index === 0}
                onLoad={() => {
                  setReady((list) => (list.includes(index) ? list : [...list, index]));
                  if (index === active) load(next);
                }}
                // The new photo fades in on top; the old one goes only after that, so nothing flashes.
                className={cn(
                  "object-cover transition-opacity motion-reduce:transition-none",
                  index === active ? "z-10 opacity-100 duration-500" : "opacity-0 delay-500 duration-0",
                )}
                sizes="100vw"
              />
            ))}
            {/* Shade only where text sits: under the header and along the bottom. */}
            <span aria-hidden className="absolute inset-x-0 top-0 z-20 h-56 bg-linear-to-b from-slate-950/85 via-slate-950/50 to-transparent" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-4/5 bg-linear-to-t from-slate-950 via-slate-950/65 via-45% to-transparent" />
          </button>
        )}

        {/* Clicks between the texts reach the photo behind. */}
        <div className="pointer-events-none flex *:pointer-events-auto">{back}</div>

        <div className="pointer-events-none mt-auto flex flex-col gap-6 pt-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          {title}
          {images.length > 1 && (
            <div className="pointer-events-auto flex shrink-0 items-center gap-1 lg:flex-row-reverse">
              <button
                type="button"
                onClick={() => setViewing(active)}
                className="flex h-11 w-fit shrink-0 cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 text-base backdrop-blur-md transition-colors duration-300 hover:border-cyan hover:bg-cyan hover:text-brand focus-visible:outline-2 focus-visible:outline-white"
              >
                <HugeiconsIcon aria-hidden icon={Image02Icon} size={20} />
                {labels.all.replace("{n}", String(images.length))}
              </button>
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                aria-label={paused ? labels.play : labels.pause}
                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 hover:text-cyan focus-visible:outline-2 focus-visible:outline-white motion-reduce:hidden"
              >
                <HugeiconsIcon aria-hidden icon={paused ? PlayIcon : PauseIcon} size={18} />
              </button>
            </div>
          )}
        </div>

        {images.length > 1 && (
          <div
            onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            className="absolute inset-x-5 bottom-5 flex gap-1.5 md:inset-x-10 md:bottom-8"
          >
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={`${name} ${index + 1}`}
                aria-current={index === active}
                onClick={() => show(index)}
                className="group flex h-6 min-w-0 flex-1 cursor-pointer items-end rounded-md focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className="h-1 w-full overflow-hidden rounded-full bg-white/30 transition-colors duration-300 group-hover:bg-white/60">
                  {index <= active && (
                    <span
                      // The line is the clock: when it is full, the next photo comes.
                      onAnimationEnd={() => show(next)}
                      style={{ animationPlayState: running ? "running" : "paused" }}
                      className={cn(
                        "block size-full origin-left rounded-full bg-cyan",
                        index === active && "motion-safe:animate-[fn-fill_5s_linear]",
                      )}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {viewing !== null && (
        <PhotoViewer
          images={images}
          name={name}
          labels={labels}
          current={viewing}
          onChange={setViewing}
          onClose={() => setViewing(null)}
        />
      )}
    </section>
  );
};

type PhotoViewerProps = FitnessGalleryProps & {
  current: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

const PhotoViewer = ({ images, name, labels, current, onChange, onClose }: PhotoViewerProps) => {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const move = (step: number) => onChange((current + step + images.length) % images.length);

  useEffect(() => {
    dialogRef.current?.showModal();
    lockBodyScroll();
    return unlockBodyScroll;
  }, []);

  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[current] as HTMLElement | undefined;
    // Keeps the current thumbnail in the middle of the strip.
    if (strip && thumb) strip.scrollTo({ left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2, behavior: "smooth" });
  }, [current]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={name}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent backdrop:bg-transparent"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.3 }}
        className="flex h-full flex-col gap-4 bg-[#010d18]/95 p-4 text-white sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="min-w-0 truncate text-base">{name}</p>
          <div className="flex shrink-0 items-center gap-4">
            <p aria-live="polite" className="text-base text-white/70 tabular-nums">
              {current + 1} / {images.length}
            </p>
            <button type="button" autoFocus onClick={() => dialogRef.current?.close()} aria-label={labels.close} className={roundButton}>
              <HugeiconsIcon aria-hidden icon={Cancel01Icon} size={22} />
            </button>
          </div>
        </div>

        <div className="relative min-h-0 flex-1">
          <AnimatePresence initial={false}>
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
              onPanEnd={(_, { offset }) => {
                if (images.length > 1 && Math.abs(offset.x) > 50) move(offset.x < 0 ? 1 : -1);
              }}
              className="absolute inset-0 touch-pan-y"
            >
              <RemoteImage
                src={images[current]}
                alt={`${name} ${current + 1}`}
                fill
                draggable={false}
                className="object-contain select-none"
                sizes="100vw"
              />
            </motion.div>
          </AnimatePresence>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label={labels.previous}
                className={cn(roundButton, "absolute top-1/2 left-0 -translate-y-1/2 max-sm:hidden")}
              >
                <HugeiconsIcon aria-hidden icon={ArrowLeft01Icon} size={26} />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label={labels.next}
                className={cn(roundButton, "absolute top-1/2 right-0 -translate-y-1/2 max-sm:hidden")}
              >
                <HugeiconsIcon aria-hidden icon={ArrowRight01Icon} size={26} />
              </button>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div ref={stripRef} className="relative mx-auto flex max-w-full gap-2 overflow-x-auto [scrollbar-width:none]">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={`${name} ${index + 1}`}
                aria-current={index === current}
                onClick={() => onChange(index)}
                className={cn(
                  "relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-[border-color,opacity] duration-300",
                  index === current ? "border-cyan" : "border-transparent opacity-50 hover:opacity-100",
                )}
              >
                <RemoteImage src={image} alt="" fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </dialog>
  );
};

export default GymHero;
