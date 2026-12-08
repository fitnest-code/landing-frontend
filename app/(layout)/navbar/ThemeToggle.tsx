"use client";

import { flushSync } from "react-dom";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";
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
        "group inline-flex size-11 cursor-pointer items-center justify-center rounded-xl border border-border-muted text-turquoise backdrop-blur-md transition-colors hover:border-cyan hover:bg-cyan/15",
        className,
      )}
    >
      <MoonIcon weight="duotone" className="size-5 transition-transform duration-500 motion-safe:group-hover:-rotate-45 dark:hidden" />
      <SunIcon weight="duotone" className="hidden size-5 transition-transform duration-500 motion-safe:group-hover:rotate-90 dark:block" />
    </button>
  );
};

export default ThemeToggle;
