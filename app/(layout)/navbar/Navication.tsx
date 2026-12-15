"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretDownIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/provider";
import { addLocaleToPathname, stripLocaleFromPathname } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const Navication = ({ glass }: { glass: string }) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const normalizedPathname = stripLocaleFromPathname(pathname || "/");
  const { t, locale } = useI18n();
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hallsPath = addLocaleToPathname("/fitness-centers", locale);
  const fitStorePath = addLocaleToPathname("/fit-market", locale);
  const plansPath = addLocaleToPathname("/offers", locale);
  const bmiPath = addLocaleToPathname("/bmi", locale);
  const partnerPath = addLocaleToPathname("/partner", locale);

  const isRouteActive = (href: string) => {
    const path = stripLocaleFromPathname(href).split("#")[0] || "/";
    if (path === "/") return false;
    return (
      normalizedPathname === path || normalizedPathname.startsWith(`${path}/`)
    );
  };

  const isHallsMenu =
    isRouteActive(hallsPath) || isRouteActive(fitStorePath);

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

  const linkClass = (active: boolean) =>
    cn(
      "relative whitespace-nowrap text-sm font-medium leading-7 text-ink transition-colors hover:text-turquoise 2xl:text-base",
      "after:absolute after:-bottom-1 after:left-1/2 after:h-0.5 after:w-5 after:-translate-x-1/2 after:rounded-full after:bg-turquoise after:transition-all after:duration-300",
      active
        ? "text-turquoise after:w-5 after:opacity-100"
        : "after:w-0 after:opacity-0 hover:after:w-5 hover:after:opacity-100",
    );

  return (
    <nav className="hidden min-w-0 items-center justify-center self-stretch gap-6 xl:flex 2xl:gap-8">
      <div
        // Reaches the header's edge, so the pointer never leaves it on the way to the menu.
        className="relative -mb-2 flex items-center self-stretch pb-2"
        ref={menuRef}
        onMouseEnter={openMenu}
        onMouseLeave={scheduleClose}
      >
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          onFocus={openMenu}
          aria-expanded={open}
          aria-haspopup="menu"
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 transition-colors",
            isHallsMenu || open ? "text-turquoise" : "text-ink",
          )}
        >
          {/* The line belongs to the text only, not to the arrow. */}
          <span className={linkClass(isHallsMenu || open)}>{t.nav.halls}</span>
          <CaretDownIcon
            weight="bold"
            className={cn(
              "size-4 transition-transform duration-200",
              open && "rotate-180",
            )}
          />
        </button>
        {open ? (
          // Same glass as the header, hanging from its bottom edge.
          <div
            role="menu"
            className={cn(
              "absolute -inset-x-4 top-full flex flex-col items-start gap-2 rounded-b-2xl border-t-0 px-4 py-3 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200",
              glass,
            )}
          >
            {[
              { href: hallsPath, label: t.nav.hallsDropdown },
              { href: fitStorePath, label: t.footer.fitStore },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={linkClass(isRouteActive(href))}
              >
                {label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>

      <Link href={plansPath} className={linkClass(isRouteActive(plansPath))}>
        {t.nav.plans}
      </Link>
      <Link href={bmiPath} className={linkClass(isRouteActive(bmiPath))}>
        {t.nav.bmi}
      </Link>
      <Link
        href={partnerPath}
        className={linkClass(isRouteActive(partnerPath))}
      >
        {t.nav.becomePartner}
      </Link>
    </nav>
  );
};

export default Navication;
