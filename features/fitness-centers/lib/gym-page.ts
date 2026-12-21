/** Shared by the gym page and its skeleton, so nothing moves when the page arrives. */
export const heroSectionClass = "-mt-[var(--fn-navbar-height,5.5rem)] px-(--fn-edge) py-3 md:py-5";
export const heroBoxClass =
  "relative isolate flex min-h-[min(600px,calc(100svh-1.5rem))] flex-col gap-6 overflow-hidden rounded-3xl bg-slate-900 px-5 pt-[5.5rem] pb-12 text-white md:min-h-[min(720px,calc(100svh-2.5rem))] md:px-10 md:pt-24 md:pb-16";
export const gymGridClass =
  "grid gap-3 px-(--fn-edge) pb-16 md:grid-cols-2 md:gap-5 md:pb-24 lg:grid-cols-[minmax(0,1fr)_clamp(420px,42%,640px)] lg:grid-rows-[auto_1fr]";
export const gymCardClass =
  "rounded-3xl border border-border-muted bg-surface shadow-[0_12px_32px_rgba(2,22,42,0.06)] dark:bg-page";
export const planCardClass = "flex flex-col gap-5 px-4 pt-6 pb-4 md:px-5 md:pb-5 lg:col-start-2";
