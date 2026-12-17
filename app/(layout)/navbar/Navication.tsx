"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/provider";
import { stripLocaleFromPathname } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { useNavLinks, type NavLink } from "./nav-links";
import NavMenu, { NavMenuList } from "./NavMenu";
import NavPaymentPanel from "./NavPaymentPanel";

const linkClass = (active: boolean) =>
  cn(
    "relative whitespace-nowrap text-sm font-medium leading-7 text-ink transition-colors hover:text-turquoise 2xl:text-base",
    "after:absolute after:-bottom-1 after:left-1/2 after:h-0.5 after:w-5 after:-translate-x-1/2 after:rounded-full after:bg-turquoise after:transition-all after:duration-300",
    active
      ? "text-turquoise after:w-5 after:opacity-100"
      : "after:w-0 after:opacity-0 hover:after:w-5 hover:after:opacity-100",
  );

const Navication = () => {
  const pathname = stripLocaleFromPathname(usePathname() || "/");
  const { t } = useI18n();
  const { centers, plans, bmi, payment, company, becomePartner, corporate, faq } = useNavLinks();

  const isActive = (href: string) => {
    const path = stripLocaleFromPathname(href);
    return pathname === path || pathname.startsWith(`${path}/`);
  };
  const anyActive = (links: NavLink[]) => links.some(({ href }) => isActive(href));

  return (
    <nav className="hidden min-w-0 items-center justify-center self-stretch gap-3 min-[90rem]:gap-5 xl:flex 2xl:gap-8">
      <NavMenu label={t.footer.company} active={anyActive(company)} linkClass={linkClass}>
        <NavMenuList links={company} isActive={isActive} />
      </NavMenu>
      <NavMenu label={t.nav.partners} active={anyActive(centers)} linkClass={linkClass}>
        <NavMenuList links={centers} isActive={isActive} />
      </NavMenu>
      <Link href={plans.href} className={linkClass(isActive(plans.href))}>
        {plans.label}
      </Link>
      <NavMenu label={payment.label} active={isActive(payment.href)} linkClass={linkClass}>
        <NavPaymentPanel href={payment.href} />
      </NavMenu>
      <Link href={bmi.href} className={linkClass(isActive(bmi.href))}>
        {bmi.label}
      </Link>
      <Link href={becomePartner.href} className={linkClass(isActive(becomePartner.href))}>
        {becomePartner.label}
      </Link>
      <Link href={corporate.href} className={linkClass(isActive(corporate.href))}>
        {corporate.label}
      </Link>
      <Link href={faq.href} className={linkClass(isActive(faq.href))}>
        {faq.label}
      </Link>
    </nav>
  );
};

export default Navication;
