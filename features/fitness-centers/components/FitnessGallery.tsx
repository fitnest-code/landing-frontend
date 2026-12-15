"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CaretLeftIcon, CaretRightIcon, ImagesIcon, XIcon } from "@phosphor-icons/react";
import RemoteImage from "@/components/common/RemoteImage";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/lock-body-scroll";
import { cn } from "@/lib/utils";

const roundButton =
  "flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-cyan hover:text-brand focus-visible:outline-2 focus-visible:outline-cyan";

type FitnessGalleryProps = {
  images: string[];
  name: string;
  labels: { all: string; previous: string; next: string; close: string };
};

/** A grid of photos; a click opens them full screen. */
const FitnessGallery = ({ images, name, labels }: FitnessGalleryProps) => {
  const [current, setCurrent] = useState<number | null>(null);
  const count = images.length;
  // Only these numbers of photos fill the grid without a hole.
  const shown = count >= 5 ? 5 : count >= 3 ? 3 : count;

  return (
    <>
      <div
        className={cn(
          "relative grid gap-2 overflow-hidden rounded-3xl sm:h-[440px] lg:h-[500px]",
          shown > 1 && "grid-cols-2",
          shown === 3 && "sm:grid-cols-3 sm:grid-rows-2",
          shown === 5 && "sm:grid-cols-4 sm:grid-rows-2",
        )}
      >
        {images.slice(0, shown).map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`${name} ${index + 1}`}
            className={cn(
              "group relative aspect-[4/3] cursor-pointer overflow-hidden bg-black/[0.04] focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan sm:aspect-auto dark:bg-white/5",
              index === 0 && shown > 2 && "col-span-2 sm:row-span-2",
              index > 2 && "max-sm:hidden",
            )}
          >
            <RemoteImage
              src={image}
              alt=""
              fill
              priority={index === 0}
              className="object-cover transition-[scale,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:brightness-90 motion-safe:group-hover:scale-[1.04]"
              sizes={index === 0 ? "(max-width: 640px) 100vw, 640px" : "(max-width: 640px) 50vw, 320px"}
            />
          </button>
        ))}
        {count > 1 && (
          <button
            type="button"
            onClick={() => setCurrent(0)}
            className="absolute right-4 bottom-4 z-10 flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-brand shadow-md transition-colors duration-300 hover:bg-cyan focus-visible:outline-2 focus-visible:outline-cyan"
          >
            <ImagesIcon size={20} />
            {labels.all.replace("{n}", String(count))}
          </button>
        )}
      </div>

      {current !== null && (
        <PhotoViewer
          images={images}
          name={name}
          labels={labels}
          current={current}
          onChange={setCurrent}
          onClose={() => setCurrent(null)}
        />
      )}
    </>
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
              <XIcon size={20} weight="bold" />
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
                <CaretLeftIcon size={22} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label={labels.next}
                className={cn(roundButton, "absolute top-1/2 right-0 -translate-y-1/2 max-sm:hidden")}
              >
                <CaretRightIcon size={22} weight="bold" />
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

export default FitnessGallery;
