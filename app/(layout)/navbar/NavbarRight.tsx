"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { useI18n } from "@/lib/i18n/provider";
import { useMemo } from "react";
import Image from "next/image";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";
import AzerbaijanFlag from "@/public/images/AzerbaijanFlag.webp";
import EnglishFlag from "@/public/images/EnglishFlag.svg";
import RussianFlag from "@/public/images/RussianFlag.svg";
import ThemeToggle from "./ThemeToggle";
import { cn } from "@/lib/utils";

const LOCALE_ORDER = ["az", "en", "ru"] as const;

const NavbarRight = ({ overHero }: { overHero: boolean }) => {
  const { locale, setLocale } = useI18n();

  const locales = useMemo(
    () => ({
      az: { label: "Azərbaycan", flag: AzerbaijanFlag },
      en: { label: "English", flag: EnglishFlag },
      ru: { label: "Русский", flag: RussianFlag },
    }),
    [],
  );

  const currentLocale = locales[locale as "az" | "en" | "ru"] ?? locales.az;

  return (
    <div className="flex items-center gap-3 md:gap-5">
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Select
          value={locale}
          onValueChange={(value) => setLocale(value as "az" | "en" | "ru")}
        >
          <SelectTrigger
            aria-label={`Select language. Current language: ${currentLocale.label}`}
            className="!h-11 w-auto cursor-pointer rounded-xl border border-border-muted !bg-transparent py-0 pr-3 pl-2 shadow-none backdrop-blur-md transition-colors hover:border-cyan hover:!bg-cyan/15 data-[state=open]:border-cyan data-[state=open]:!bg-cyan/15 [&>svg]:hidden [&[data-state=open]_.fn-caret]:rotate-180"
          >
            <div className="flex items-center gap-2">
              <span className="relative size-6 overflow-hidden rounded-full outline outline-1 outline-[#E5E6F2] outline-offset-[-1px]">
                <Image
                  src={currentLocale.flag}
                  alt={currentLocale.label}
                  fill
                  sizes="28px"
                  className="object-cover"
                />
              </span>
              <span className="hidden text-sm font-semibold text-ink md:inline">
                {locale.toUpperCase()}
              </span>
              <CaretDownIcon weight="bold" className="fn-caret size-3.5 text-ink transition-transform duration-200" />
            </div>
          </SelectTrigger>
          <SelectContent
            align="end"
            side="bottom"
            sideOffset={14}
            className={cn(
              "z-[60] w-[188px] min-w-[188px] overflow-hidden rounded-[20px] border border-border-muted bg-surface/85 p-2 text-ink shadow-lg backdrop-blur-xl [&_[data-slot=select-item]]:w-full",
              overHero && "fn-over-hero fn-glass border-white/15 bg-white/10",
            )}
          >
            <SelectGroup className="flex w-full flex-col gap-1">
              {LOCALE_ORDER.map((lang) => {
                const meta = locales[lang];
                const isActive = lang === locale;

                return (
                  <SelectItem
                    key={lang}
                    value={lang}
                    className={cn(
                      "group w-full cursor-pointer rounded-xl border-0 p-0 text-ink",
                      "focus:bg-transparent focus:text-ink data-[highlighted]:bg-transparent data-[highlighted]:text-ink",
                      "[&>span.absolute]:hidden [&>span:last-child]:block [&>span:last-child]:w-full",
                    )}
                  >
                    <div
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-2.5 py-2 transition-colors group-data-[highlighted]:bg-cyan/10",
                        isActive && "bg-cyan/15 font-semibold",
                      )}
                    >
                      <span className="relative size-6 shrink-0 overflow-hidden rounded-full bg-white outline outline-1 outline-[#E5E6F2] outline-offset-[-1px]">
                        <Image
                          src={meta.flag}
                          alt={meta.label}
                          fill
                          sizes="24px"
                          className="object-cover"
                        />
                      </span>
                      <span className="flex-1 text-left text-sm leading-5 text-ink">
                        {meta.label}
                      </span>
                      {isActive && (
                        <CheckIcon weight="bold" className="size-4 text-turquoise" />
                      )}
                    </div>
                  </SelectItem>
                );
              })}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

    </div>
  );
};

export default NavbarRight;
