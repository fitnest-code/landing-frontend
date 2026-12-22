"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { stripLocaleFromPathname } from "@/lib/i18n/config";
import DownloadAppButton from "./DownloadAppButton";
import HamburgerMenu from "./HamburgerMenu";
import Logo from "./Logo";
import NavbarRight from "./NavbarRight";
import Navication from "./Navication";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const navRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  // These pages open on a photo or a dark panel for the header to sit on.
  const hasHero = /^\/((fitness-centers\/[^/]+|partner)\/?)?$/.test(stripLocaleFromPathname(usePathname() || "/"));
  const overHero = hasHero && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const node = navRef.current;
    if (!node) return;

    const syncHeight = () => {
      document.documentElement.style.setProperty(
        "--fn-navbar-height",
        `${node.offsetHeight}px`,
      );
    };

    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const glass = cn(
    "fn-glass border backdrop-blur-xl transition-[background-color,border-color] duration-300",
    overHero
      ? "border-white/15 bg-white/10"
      : "border-border-muted bg-surface/85 shadow-lg",
  );

  return (
    <div
      ref={navRef}
      className={cn(
        "fixed inset-x-0 z-50 px-[calc(var(--fn-edge)+var(--fn-header-inset,0px))] transition-[padding,top] duration-300",
        // Over a hero it moves up on scroll and keeps its height: a new --fn-navbar-height restyles the whole page.
        hasHero ? "pt-5 pb-3 md:pt-8" : "py-3",
        hasHero && isScrolled ? "-top-2 md:-top-5" : "top-0",
        overHero && "fn-over-hero",
      )}
    >
      <header className="relative mx-auto grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 rounded-[20px] p-2">
        {/* Blur sits on its own layer: on the header it would trap the fixed mobile menu. */}
        <div aria-hidden className={cn("absolute inset-0 -z-10 rounded-[inherit]", glass)} />
        <div className="flex items-center gap-3 pl-2 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-4 motion-safe:duration-700">
          <HamburgerMenu />
          <Logo />
        </div>
        <Navication />
        <div className="col-start-3 flex items-center justify-end gap-2 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-4 motion-safe:duration-700 motion-safe:delay-150 motion-safe:fill-mode-backwards">
          <NavbarRight overHero={overHero} />
          <DownloadAppButton />
        </div>
      </header>
    </div>
  );
};

export default Navbar;
