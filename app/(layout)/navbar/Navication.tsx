"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarbellIcon, CaretDownIcon, StorefrontIcon } from "@phosphor-icons/react";
import { useEffect, useRef, type Dispatch, type SetStateAction } from "react";
import { useI18n } from "@/lib/i18n/provider";
import { addLocaleToPathname, stripLocaleFromPathname } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

type NavicationProps = {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
};

const Navication = ({ open, setOpen }: NavicationProps) => {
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
  }, [open, setOpen]);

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
        className="-mb-2 flex items-center self-stretch pb-2"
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
            "inline-flex cursor-pointer items-center gap-1.5",
            linkClass(isHallsMenu),
          )}
        >
          {t.nav.halls}
          <CaretDownIcon
            weight="bold"
            className={cn(
              "size-4 transition-transform duration-200",
              open && "rotate-180",
            )}
          />
        </button>
        {open ? (
          // Positioned against the header, whose glass extends behind it.
          <div
            role="menu"
            className="absolute inset-x-0 top-full flex h-20 items-center justify-center gap-3 pb-2 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-300"
          >
            {[
              { href: hallsPath, label: t.nav.hallsDropdown, Icon: BarbellIcon },
              { href: fitStorePath, label: t.footer.fitStore, Icon: StorefrontIcon },
            ].map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={cn(
                  "group flex min-w-48 items-center gap-3 rounded-xl px-3 py-2.5 text-base font-medium transition-colors hover:bg-cyan/15",
                  isRouteActive(href) ? "bg-cyan/10 text-turquoise" : "text-ink",
                )}
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-cyan/15 text-turquoise transition-colors duration-300 group-hover:bg-cyan group-hover:text-brand">
                  <Icon weight="duotone" className="size-5" />
                </span>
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
