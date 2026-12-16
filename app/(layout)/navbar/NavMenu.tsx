"use client";
import Link from "next/link";
import { CaretDownIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { NavLink } from "./nav-links";

type NavMenuProps = {
  label: string;
  active: boolean;
  linkClass: (active: boolean) => string;
  /** The panel's content; a click on any link in it closes the panel. */
  children: ReactNode;
};

const NavMenu = ({ label, active, linkClass, children }: NavMenuProps) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const highlighted = open || active;

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  useEffect(() => clearCloseTimer, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      className="relative flex items-center self-stretch"
      ref={menuRef}
      // Only a mouse hovers: a finger would open the panel here and close it again with the click.
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        clearCloseTimer();
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        clearCloseTimer();
        closeTimer.current = setTimeout(() => setOpen(false), 200);
      }}
      onBlur={(event) => event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan",
          highlighted ? "text-turquoise" : "text-ink",
        )}
      >
        {/* The line belongs to the text only, not to the arrow. */}
        <span className={linkClass(highlighted)}>{label}</span>
        <CaretDownIcon
          aria-hidden
          weight="bold"
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open && (
        // The padding bridges the gap to the header, so the pointer never leaves the menu on its way.
        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-5">
          <div
            onClick={(event) => (event.target as Element).closest("a") && setOpen(false)}
            className="w-max origin-top rounded-3xl border border-border-muted bg-surface p-2 shadow-[0_24px_60px_rgba(2,22,42,0.18)] motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:slide-in-from-top-2 motion-safe:duration-200"
          >
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

export const NavMenuList = ({ links, isActive }: { links: NavLink[]; isActive: (href: string) => boolean }) => (
  <ul className="flex min-w-72 flex-col gap-1">
    {links.map(({ href, label, hint, Icon }) => {
      const active = isActive(href);
      return (
        <li key={href}>
          <Link
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group/item flex items-center gap-4 rounded-2xl p-3 pr-6 transition-colors duration-200 hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-cyan dark:hover:bg-white/5",
              active && "bg-black/[0.04] dark:bg-white/5",
            )}
          >
            <span
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-200 group-hover/item:bg-cyan group-hover/item:text-brand",
                active ? "bg-cyan text-brand" : "bg-brand/[0.06] text-heading dark:bg-white/10",
              )}
            >
              <Icon aria-hidden size={22} />
            </span>
            <span className="flex flex-col">
              <span className="text-base leading-6 font-medium text-heading">{label}</span>
              <span className="text-sm leading-5 text-desc-2 dark:text-title">{hint}</span>
            </span>
          </Link>
        </li>
      );
    })}
  </ul>
);

export default NavMenu;
