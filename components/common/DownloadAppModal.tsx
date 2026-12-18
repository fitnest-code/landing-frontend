"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { XIcon } from "@phosphor-icons/react";
import StoreBadges from "@/features/home/components/StoreBadges";
import { useI18n } from "@/lib/i18n/provider";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/lock-body-scroll";

type DownloadAppModalProps = { isOpen: boolean; onClose: () => void };

const Dialog = ({ onClose }: Pick<DownloadAppModalProps, "onClose">) => {
  const t = useI18n().t.home;
  const ref = useRef<HTMLDialogElement>(null);

  // A layout effect, as the browser can only give the focus back to the button while the dialog is still on the page.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    lockBodyScroll();
    return () => {
      unlockBodyScroll();
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="download-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // Only a click outside the card lands on the dialog itself.
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto w-[min(56rem,calc(100vw-2rem))] max-w-none overflow-x-hidden overflow-y-auto rounded-3xl bg-surface p-0 text-left whitespace-normal text-ink shadow-2xl transition-[opacity,scale] duration-300 ease-out backdrop:bg-brand/60 backdrop:backdrop-blur-md motion-reduce:transition-none starting:open:scale-95 starting:open:opacity-0"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t.downloadClose}
        className="absolute top-4 right-4 z-10 flex size-11 cursor-pointer items-center justify-center rounded-xl text-heading transition-colors duration-200 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-cyan dark:hover:bg-white/10"
      >
        <XIcon aria-hidden weight="bold" className="size-5" />
      </button>
      <div className="grid md:grid-cols-[1fr_1.25fr]">
        <div className="relative isolate flex h-48 items-center justify-center bg-(image:--fn-panel) md:h-auto">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_60%_70%,rgb(0_219_219/0.4),transparent_60%)]"
          />
          <Image
            src="/images/fitnest-3d.webp"
            alt=""
            width={974}
            height={977}
            unoptimized
            className="h-36 w-auto drop-shadow-[0_24px_30px_rgb(1_23_41/0.3)] md:h-64"
          />
        </div>

        <div className="flex flex-col gap-7 p-6 md:p-10">
          <div className="flex flex-col gap-3">
            <h2 id="download-modal-title" className="pr-6 text-2xl leading-tight font-medium text-heading lg:text-[1.75rem]">
              {t.downloadTitle}
            </h2>
            <p className="text-base leading-7 text-desc-2 dark:text-title">{t.downloadDescription}</p>
          </div>

          {/* A phone cannot scan its own screen, so there only the store buttons are left. */}
          {/* Code, scan hint and store buttons in one card, sharing one left edge beside the code. */}
          <div className="hidden items-center gap-6 rounded-2xl border border-border-muted bg-page p-4 md:flex">
            <div className="size-36 shrink-0 rounded-xl bg-white p-3">
              <div className="overflow-hidden">
                {/* Enlarged, to leave out the frame drawn around the code. */}
                <Image src="/icons/payment-options/qr.svg" alt="" width={120} height={120} className="size-full scale-[1.2]" />
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-4">
              <p className="flex flex-col gap-1 text-base leading-6 text-desc-2 dark:text-title">
                <span className="text-xl font-medium text-heading">{t.qrDownloadTitle}</span>
                {t.qrDownloadSubtitle}
              </p>
              <StoreBadges dark />
            </div>
          </div>

          <StoreBadges dark className="md:hidden" />
        </div>
      </div>
    </dialog>
  );
};

/** Invites to install the app; opened by the download buttons. */
const DownloadAppModal = ({ isOpen, onClose }: DownloadAppModalProps) =>
  isOpen ? <Dialog onClose={onClose} /> : null;

export default DownloadAppModal;
