"use client";

import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { XIcon } from "@phosphor-icons/react";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/lock-body-scroll";
import { cn } from "@/lib/utils";
import { saveConsent, useConsent, type CookieConsent } from "./consent";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan";
const BUTTON = cn("min-h-11 cursor-pointer rounded-full px-6 text-sm font-medium whitespace-nowrap transition-colors", FOCUS);
const FILLED = cn(BUTTON, "bg-brand text-white hover:bg-cyan hover:text-brand dark:bg-cyan dark:text-brand dark:hover:bg-[#5cebeb]");
const OUTLINED = cn(BUTTON, "border border-brand/25 text-heading hover:border-cyan hover:bg-cyan/15 dark:border-white/30 dark:hover:border-cyan");
const TEXT_LINK = cn("cursor-pointer rounded font-medium text-heading underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-cyan hover:decoration-2", FOCUS);

/** One line at the bottom of the page, until the visitor answers. */
const CookieBar = ({ onManage }: { onManage: () => void }) => {
  const t = useI18n().t.cookies;

  return (
    <section
      aria-label={t.title}
      className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-5xl flex-col gap-4 rounded-3xl border border-border-muted bg-surface p-4 text-ink shadow-[0_12px_40px_rgb(2_22_42/0.22)] transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none md:flex-row md:items-center md:rounded-full md:py-3 md:pr-3 md:pl-5 starting:translate-y-6 starting:opacity-0"
    >
      <div className="flex flex-1 items-center gap-3">
        <Image src="/images/fitnest-3d.webp" alt="" width={36} height={36} className="shrink-0" />
        <p className="text-sm leading-5">
          {t.text}{" "}
          <button type="button" onClick={onManage} className={TEXT_LINK}>
            {t.manage}
          </button>
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 md:flex">
        <button type="button" onClick={() => saveConsent("necessary")} className={OUTLINED}>
          {t.decline}
        </button>
        <button type="button" onClick={() => saveConsent("all")} className={FILLED}>
          {t.allow}
        </button>
      </div>
    </section>
  );
};

const Category = ({ title, text, textId, children }: { title: string; text: string; textId?: string; children: ReactNode }) => (
  <li className="flex flex-col gap-2 py-5">
    <div className="flex min-h-7 items-center justify-between gap-4">
      <h3 className="text-base font-medium text-heading">{title}</h3>
      {children}
    </div>
    <p id={textId} className="max-w-[46ch] text-sm leading-6 text-desc-2 dark:text-title">
      {text}
    </p>
  </li>
);

const CookieDialog = ({ consent, onClose }: { consent?: CookieConsent | null; onClose: () => void }) => {
  const { t: messages, locale } = useI18n();
  const t = messages.cookies;
  const ref = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const statisticsTextId = useId();
  const [statistics, setStatistics] = useState(consent === "all");

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    // The browser would pick the close button, and draw a ring around it.
    titleRef.current?.focus();
    lockBodyScroll();
    return () => {
      unlockBodyScroll();
      dialog?.close();
    };
  }, []);

  const save = (value: CookieConsent) => {
    saveConsent(value);
    onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="cookie-settings-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // Only a click outside the card lands on the dialog itself.
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] max-w-none overflow-y-auto rounded-3xl bg-surface p-0 text-left text-ink shadow-2xl transition-[opacity,scale] duration-300 ease-out backdrop:bg-brand/60 backdrop:backdrop-blur-md motion-reduce:transition-none starting:open:scale-95 starting:open:opacity-0"
    >
      <div className="p-6 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 ref={titleRef} tabIndex={-1} id="cookie-settings-title" className="text-2xl font-medium text-heading outline-none">
            {t.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className={cn("-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full text-heading transition-colors hover:bg-cyan/15", FOCUS)}
          >
            <XIcon aria-hidden weight="bold" className="size-5" />
          </button>
        </div>

        <ul className="divide-y divide-border-muted">
          <Category title={t.necessary} text={t.necessaryText}>
            <span className="shrink-0 rounded-full bg-cyan/15 px-3 py-1 text-xs font-medium text-heading">{t.alwaysOn}</span>
          </Category>
          <Category title={t.statistics} text={t.statisticsText} textId={statisticsTextId}>
            <input
              type="checkbox"
              role="switch"
              aria-label={t.statistics}
              aria-describedby={statisticsTextId}
              checked={statistics}
              onChange={(event) => setStatistics(event.target.checked)}
              className={cn(
                "relative h-7 w-12 shrink-0 cursor-pointer appearance-none rounded-full bg-[#7c8798] transition-[background-color,box-shadow] before:absolute before:top-1 before:left-1 before:size-5 before:rounded-full before:bg-white before:transition-[translate,background-color] hover:ring-4 hover:ring-cyan/25 checked:bg-cyan checked:before:translate-x-5 checked:before:bg-brand",
                FOCUS,
              )}
            />
          </Category>
        </ul>

        <div className="grid gap-2 pt-2 sm:grid-cols-2">
          <button type="button" onClick={() => save(statistics ? "all" : "necessary")} className={OUTLINED}>
            {t.confirm}
          </button>
          <button type="button" onClick={() => save("all")} className={FILLED}>
            {t.allowAll}
          </button>
        </div>
        <p className="pt-5 text-center text-sm">
          <Link href={addLocaleToPathname("/privacy", locale)} onClick={onClose} className={TEXT_LINK}>
            {messages.footer.privacy}
          </Link>
        </p>
      </div>
    </dialog>
  );
};

type CookieSettingsProps = { open: boolean; onOpen: () => void; onClose: () => void };

/** Asks once about cookies; the settings open from the bar and from the footer. */
const CookieSettings = ({ open, onOpen, onClose }: CookieSettingsProps) => {
  const consent = useConsent();

  if (open) return <CookieDialog consent={consent} onClose={onClose} />;
  return consent === null ? <CookieBar onManage={onOpen} /> : null;
};

export default CookieSettings;
