"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/provider";
import { addLocaleToPathname, stripLocaleFromPathname } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import NavMenu from "./NavMenu";

const linkClass = (active: boolean) =>
  cn(
    "relative whitespace-nowrap text-sm font-medium leading-7 text-ink transition-colors hover:text-turquoise 2xl:text-base",
    "after:absolute after:-bottom-1 after:left-1/2 after:h-0.5 after:w-5 after:-translate-x-1/2 after:rounded-full after:bg-turquoise after:transition-all after:duration-300",
    active
      ? "text-turquoise after:w-5 after:opacity-100"
      : "after:w-0 after:opacity-0 hover:after:w-5 hover:after:opacity-100",
  );

const Navication = ({ glass }: { glass: string }) => {
  const pathname = usePathname();
  const normalizedPathname = stripLocaleFromPathname(pathname || "/");
  const { t, locale } = useI18n();
  const plansPath = addLocaleToPathname("/offers", locale);
  const bmiPath = addLocaleToPathname("/bmi", locale);

  const isRouteActive = (href: string) => {
    const path = stripLocaleFromPathname(href);
    return normalizedPathname === path || normalizedPathname.startsWith(`${path}/`);
  };
  const menuProps = { glass, linkClass, isActive: isRouteActive };

  return (
    <nav className="hidden min-w-0 items-center justify-center self-stretch gap-6 xl:flex 2xl:gap-8">
      <NavMenu
        {...menuProps}
        label={t.nav.halls}
        links={[
          { href: addLocaleToPathname("/fitness-centers", locale), label: t.nav.hallsDropdown },
          { href: addLocaleToPathname("/fit-market", locale), label: t.footer.fitStore },
        ]}
      />
      <Link href={plansPath} className={linkClass(isRouteActive(plansPath))}>
        {t.nav.plans}
      </Link>
      <Link href={bmiPath} className={linkClass(isRouteActive(bmiPath))}>
        {t.nav.bmi}
      </Link>
      <NavMenu
        {...menuProps}
        label={t.footer.company}
        links={[
          { href: addLocaleToPathname("/partner", locale), label: t.nav.partners },
          { href: addLocaleToPathname("/contact", locale), label: t.footer.contact },
        ]}
      />
    </nav>
  );
};

export default Navication;
