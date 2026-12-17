"use client";
import { CaretRightIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/provider";
import { stripLocaleFromPathname } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import DownloadAppModal from "@/components/common/DownloadAppModal";
import { useNavLinks } from "./nav-links";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/lock-body-scroll";

const HamburgerMenu = () => {
  const [open, setOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const pathname = usePathname();
  const normalizedPathname = stripLocaleFromPathname(pathname || "/");
  const { t } = useI18n();
  const links = useNavLinks();
  const groups = [
    { title: t.footer.company, links: links.company },
    { title: t.nav.partners, links: links.centers },
    { links: [links.plans, { ...links.payment, label: t.nav.allPayments }, links.bmi, links.becomePartner, links.corporate, links.faq] },
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    lockBodyScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      unlockBodyScroll();
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => {
    const path = stripLocaleFromPathname(href).split("#")[0] || "/";
    return (
      normalizedPathname === path || normalizedPathname.startsWith(`${path}/`)
    );
  };

  return (
    <div className="relative z-20 w-auto xl:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="relative z-20 flex w-auto cursor-pointer justify-end"
        aria-label={open ? "Close menu" : "Menu"}
        aria-expanded={open}
      >
        <AnimatePresence mode="wait" initial={false}>
          {!open ? (
            <motion.div
              key="menu"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ListIcon className="size-7 text-heading" />
            </motion.div>
          ) : (
            <motion.div
              key="close"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <XIcon className="size-7 text-[var(--fn-heading)]" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.button
            key="menu-backdrop"
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1] bg-brand-navy/30"
            onClick={() => setOpen(false)}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-0 left-0 z-10 h-dvh w-screen overflow-y-auto bg-surface pt-16 shadow-md xs:w-[320px]"
          >
            <div className="flex h-full flex-col p-5 text-ink">
              {groups.map((group) => (
                <div key={group.title ?? "main"} className="flex flex-col">
                  {group.title && <p className="px-2 pt-6 pb-1 text-sm text-desc-2 dark:text-title">{group.title}</p>}
                  <ul>
                    {group.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center gap-3 border-b border-border-muted px-2 py-3.5 text-base font-medium leading-6 transition-colors",
                            isActive(item.href) ? "text-turquoise" : "text-ink",
                          )}
                        >
                          <item.Icon aria-hidden className="size-6 shrink-0" />
                          {item.label}
                          <CaretRightIcon aria-hidden className="ml-auto" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setDownloadModalOpen(true);
                }}
                className="mt-6 inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-cyan px-4 text-base font-semibold text-brand transition-colors duration-300 hover:bg-[#5ce9e9] dark:hover:bg-white"
              >
                {t.nav.downloadApp}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <DownloadAppModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />
    </div>
  );
};

export default HamburgerMenu;
