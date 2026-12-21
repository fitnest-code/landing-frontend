import { useSyncExternalStore } from "react";

/** "all" allows the statistics tools; "necessary" refuses them. */
export type CookieConsent = "all" | "necessary";

const COOKIE = "fitnest_cookie_consent";
const listeners = new Set<() => void>();

const readConsent = (): CookieConsent | null => {
  const value = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=(all|necessary)(?:;|$)`))?.[1];
  return (value as CookieConsent | undefined) ?? null;
};

/** Google Analytics and Yandex set their cookies on the parent domain, so each level is cleared. */
const clearStatistics = () => {
  const labels = location.hostname.split(".");
  const domains = labels.map((_, index) => `; domain=.${labels.slice(index).join(".")}`);
  for (const pair of document.cookie.split("; ")) {
    const name = pair.split("=")[0];
    if (!/^_(ga|gid|gat|ym)/.test(name)) continue;
    for (const domain of ["", ...domains]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
  for (const key of Object.keys(localStorage)) if (key.startsWith("_ym")) localStorage.removeItem(key);
};

export const saveConsent = (consent: CookieConsent) => {
  const withdrawn = readConsent() === "all" && consent === "necessary";
  document.cookie = `${COOKIE}=${consent}; path=/; max-age=31536000; samesite=lax`;
  if (withdrawn) {
    clearStatistics();
    // Scripts that already run can only be stopped by loading the page again.
    location.reload();
    return;
  }
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** `null`: not chosen yet. `undefined`: not known, as the server cannot see it on a static page. */
export const useConsent = () =>
  useSyncExternalStore<CookieConsent | null | undefined>(subscribe, readConsent, () => undefined);
