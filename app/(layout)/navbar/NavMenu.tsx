"use client";
import Link from "next/link";
import { CaretDownIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type NavMenuProps = {
  label: string;
  links: { href: string; label: string }[];
  /** The header's own glass look. */
  glass: string;
  isActive: (href: string) => boolean;
  linkClass: (active: boolean) => string;
};

const NavMenu = ({ label, links, glass, isActive, linkClass }: NavMenuProps) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const highlighted = open || links.some(({ href }) => isActive(href));

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 200);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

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
      // Reaches the header's edge, so the pointer never leaves it on the way to the menu.
      className="relative -mb-2 flex items-center self-stretch pb-2"
      ref={menuRef}
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onFocus={openMenu}
        aria-expanded={open}
        aria-haspopup="menu"
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 transition-colors",
          highlighted ? "text-turquoise" : "text-ink",
        )}
      >
        {/* The line belongs to the text only, not to the arrow. */}
        <span className={linkClass(highlighted)}>{label}</span>
        <CaretDownIcon
          weight="bold"
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open ? (
        // Same glass as the header, hanging from its bottom edge.
        <div
          role="menu"
          className={cn(
            "absolute top-full -left-4 flex w-max min-w-[calc(100%+2rem)] flex-col items-start gap-2 rounded-b-2xl border-t-0 px-4 py-3 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200",
            glass,
          )}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className={linkClass(isActive(link.href))}
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default NavMenu;
