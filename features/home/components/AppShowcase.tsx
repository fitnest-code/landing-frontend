"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ChartLineUpIcon,
  MapPinIcon,
  QrCodeIcon,
  ShoppingBagIcon,
} from "@phosphor-icons/react";
import { APPLE_EASE } from "@/components/animation/Reveal";
import { cn } from "@/lib/utils";

/** iPhone that leans back in 3D and straightens up while it scrolls into view. */
export const AppPhone = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const rotateX = useTransform(progress, [0, 1], [38, 0]);
  const scale = useTransform(progress, [0, 1], [0.82, 1]);
  const y = useTransform(progress, [0, 1], [90, 0]);

  return (
    <div
      ref={ref}
      // Fades out at the bottom, into the headline.
      className="-mb-12 flex h-[440px] w-full justify-center overflow-hidden mask-b-from-60% mask-b-to-90% pt-12 perspective-[1200px] md:-mb-20 md:h-[620px] md:pt-16 lg:short:h-[440px] lg:short:pt-8"
    >
      <motion.div
        style={reduceMotion ? undefined : { rotateX, scale, y }}
        className="relative aspect-[608/1254] w-[270px] self-start drop-shadow-[0_12px_14px_rgb(2_36_58/0.3)] md:w-[380px] md:drop-shadow-[0_24px_28px_rgb(2_36_58/0.3)]"
      >
        <Image
          src="/images/home/iphone/screen-6.webp"
          alt="FitNest app"
          width={558}
          height={1212}
          unoptimized
          className="absolute top-[1.67%] left-[4.11%] h-[96.65%] w-[91.78%] rounded-[12%/5.5%]"
        />
        <Image
          src="/images/home/iphone/frame.webp"
          alt=""
          width={608}
          height={1254}
          unoptimized
          className="absolute inset-0 size-full"
        />
      </motion.div>
    </div>
  );
};

// Icon and place around the phone (wide screens) for each feature, in text order.
const CARDS = [
  { icon: MapPinIcon, side: -1, place: "[--fn-x:24rem] [--fn-angle:225deg] xl:top-24 xl:right-[calc(50%+15rem)] xl:short:top-8" },
  { icon: QrCodeIcon, side: -1, place: "[--fn-x:26rem] [--fn-angle:135deg] xl:top-[22.5rem] xl:right-[calc(50%+17rem)] xl:short:top-[17.5rem]" },
  { icon: ShoppingBagIcon, side: 1, place: "[--fn-x:24rem] [--fn-angle:315deg] xl:top-24 xl:left-[calc(50%+15rem)] xl:short:top-8" },
  { icon: ChartLineUpIcon, side: 1, place: "[--fn-x:26rem] [--fn-angle:45deg] xl:top-[22.5rem] xl:left-[calc(50%+17rem)] xl:short:top-[17.5rem]" },
];

export const AppFeatures = ({ features }: { features: { title: string; desc: string }[] }) => {
  const reduceMotion = useReducedMotion();

  return (
    <ul className="grid w-full max-w-3xl grid-cols-2 gap-3 md:gap-4 xl:contents">
      {features.map((feature, index) => {
        const { icon: Icon, side, place } = CARDS[index];
        return (
          <motion.li
            key={feature.title}
            initial={reduceMotion ? false : { opacity: 0, x: side * -60, y: index < 2 ? 40 : -40, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: (index % 2) * 0.15, ease: APPLE_EASE }}
            className={cn(
              "fn-app-card [--fn-y:8.25rem] xl:short:[--fn-y:7.75rem] flex flex-col gap-3 rounded-3xl border border-white/70 bg-white/65 p-4 max-[359px]:p-3 shadow-[0_20px_40px_rgb(2_36_58/0.12)] backdrop-blur-xl md:p-5 xl:absolute xl:w-72 dark:border-white/15 dark:bg-white/10",
              place,
            )}
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-[linear-gradient(140deg,#2ff0f0,#00b4c4)] text-brand shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_8px_16px_rgb(0_180_196/0.35)]">
              <Icon size={26} weight="duotone" aria-hidden />
            </span>
            <h3 className="text-base leading-6 font-semibold text-brand-navy max-[359px]:text-sm max-[359px]:leading-5 md:text-lg dark:text-white">
              {feature.title}
            </h3>
            <p className="hidden text-sm leading-5 text-brand-navy/75 md:block dark:text-white/75">
              {feature.desc}
            </p>
          </motion.li>
        );
      })}
    </ul>
  );
};
