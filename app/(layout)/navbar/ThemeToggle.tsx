"use client";

import { flushSync } from "react-dom";
import { MoonStarsIcon, SunIcon } from "@phosphor-icons/react";
import { useTheme } from "next-themes";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
};

const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useI18n();

  const toggleTheme = () => {
    const apply = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Older browsers have no view transitions and switch instantly.
    if (reduceMotion || !document.startViewTransition) return apply();
    // The new theme must be in the DOM before the browser takes its "after" picture.
    document.startViewTransition(() => flushSync(apply));
  };

  return (
    <button
      type="button"
      aria-label={t.nav.toggleTheme}
      onClick={toggleTheme}
      className={cn(
        "inline-flex size-11 cursor-pointer items-center justify-center rounded-xl border border-border-muted text-ink backdrop-blur-md focus-visible:outline-2 focus-visible:outline-cyan",
        className,
      )}
    >
      <MoonStarsIcon weight="fill" className="size-[22px] dark:hidden" />
      <SunIcon weight="fill" className="hidden size-[22px] dark:block" />
    </button>
  );
};

export default ThemeToggle;
