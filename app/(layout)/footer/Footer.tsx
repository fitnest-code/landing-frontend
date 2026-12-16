"use client";

import { useState } from "react";
import Image from "next/image";
import facebookIcon from "@/public/icons/facebook.svg";
import instagramIcon from "@/public/icons/instagram.svg";
import linkedinIcon from "@/public/icons/linkedin.svg";
import tiktokIcon from "@/public/icons/tiktok.svg";
import yticon from "@/public/icons/youtube.svg";
import Link from "next/link";
import { Reveal } from "@/components/animation/Reveal";
import CookieSettings from "@/components/analytics/CookieSettings";
import Container from "@/components/common/Container";
import { useI18n } from "@/lib/i18n/provider";
import { addLocaleToPathname, stripLocaleFromPathname } from "@/lib/i18n/config";
import { usePathname } from "next/navigation";
import StoreBadges from "@/features/home/components/StoreBadges";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  toMailtoHref,
  toTelHref,
} from "@/lib/constants/app-links";

type FooterProps = {
  email?: string | null;
  phone?: string | null;
};

const Footer = ({ email, phone }: FooterProps) => {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const [cookiesOpen, setCookiesOpen] = useState(false);
  const currentPath = stripLocaleFromPathname(pathname);
  const homePath = addLocaleToPathname("/", locale);
  const contactEmail = email?.trim() || CONTACT_EMAIL;
  const contactPhone = phone?.trim() || CONTACT_PHONE;
  const footerLinkClass = (href: string) => {
    const path = stripLocaleFromPathname(href);
    const active =
      currentPath === path ||
      (path !== "/" && currentPath.startsWith(`${path}/`));
    return active ? "text-turquoise" : "transition-colors hover:text-turquoise";
  };

  const platformLinks = [
    { label: t.footer.howItWorks, href: `${homePath}#how-it-works` },
    { label: t.footer.halls, href: addLocaleToPathname("/fitness-centers", locale) },
    { label: t.footer.plans, href: addLocaleToPathname("/offers", locale) },
    { label: t.footer.fitStore, href: addLocaleToPathname("/fit-market", locale) },
    { label: t.footer.bmi, href: addLocaleToPathname("/bmi", locale) },
  ];

  const companyLinks = [
    { label: t.footer.about, href: addLocaleToPathname("/about", locale) },
    { label: t.footer.corporate, href: addLocaleToPathname("/corporate", locale) },
    { label: t.footer.privacy, href: addLocaleToPathname("/privacy", locale) },
    { label: t.footer.terms, href: addLocaleToPathname("/terms", locale) },
    { label: t.footer.news, href: addLocaleToPathname("/news", locale) },
    { label: t.footer.contact, href: addLocaleToPathname("/contact", locale) },
  ];

  const partnershipLinks = [
    { label: t.footer.becomePartner, href: addLocaleToPathname("/partner", locale) },
    { label: t.footer.specialOffers, href: addLocaleToPathname("/payment-options", locale) },
    { label: t.footer.faq, href: addLocaleToPathname("/faq", locale) },
  ];

  const socials = [
    {
      href: "https://www.instagram.com/fitnest_azerbaijan?igsh=MWFvaG9yM3l3cHlhbQ%3D%3D&utm_source=qr",
      icon: instagramIcon,
      label: "Instagram",
    },
    {
      href: "https://www.facebook.com/profile.php?id=61584857837005",
      icon: facebookIcon,
      label: "Facebook",
    },
    {
      href: "https://www.linkedin.com/company/fitnest-school/?viewAsMember=true",
      icon: linkedinIcon,
      label: "LinkedIn",
    },
    {
      href: "https://www.youtube.com/@FitNestAzerbaijan",
      icon: yticon,
      label: "YouTube",
    },
    {
      href: "https://www.tiktok.com/@fitnest_azerbaijan",
      icon: tiktokIcon,
      label: "TikTok",
    },
  ];

  const columns = [
    { title: t.footer.platform, links: platformLinks },
    { title: t.footer.company, links: companyLinks },
    { title: t.footer.partnership, links: partnershipLinks },
  ];

  return (
    <footer
      id="download-app"
      className="relative scroll-mt-28 overflow-hidden border-t border-black/10 bg-page text-ink dark:border-white/10"
    >
      <Container className="pt-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 xl:grid-cols-[2fr_1fr_1fr_1fr_1.3fr]">
          <div className="col-span-full flex flex-col items-start gap-5 xl:col-span-1">
            <Link href={homePath} aria-label="FitNest">
              <img src="/icons/home/logo.svg" alt="" width={110} height={38} className="dark:hidden" />
              <img src="/icons/home/logo-white.svg" alt="" width={110} height={38} className="hidden dark:block" />
            </Link>
            <p className="max-w-xs text-sm leading-6 text-ink/70">{t.footer.tagline}</p>
            <div className="flex flex-wrap gap-2">
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-11 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] transition-colors hover:border-cyan hover:bg-cyan/15 dark:border-white/10 dark:bg-white/5"
                >
                  {/* The files are white; black in light mode. */}
                  <Image src={social.icon} width={18} height={18} alt="" className="brightness-0 dark:invert" />
                </Link>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-5">
              <p className="text-xs text-ink/70">{column.title}</p>
              <ul className="flex flex-col items-start gap-4 text-sm">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={footerLinkClass(item.href)}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                {column.links === companyLinks && (
                  <li>
                    <button
                      type="button"
                      onClick={() => setCookiesOpen(true)}
                      className="cursor-pointer text-left transition-colors hover:text-turquoise"
                    >
                      {t.cookies.title}
                    </button>
                  </li>
                )}
              </ul>
            </nav>
          ))}

          <div className="flex flex-col gap-5 max-md:col-span-full">
            <p className="text-xs text-ink/70">{t.footer.contact}</p>
            <div className="flex flex-col items-start gap-4 text-sm">
              <a href={toTelHref(contactPhone)} className="transition-colors hover:text-turquoise">
                {contactPhone}
              </a>
              <a href={toMailtoHref(contactEmail)} className="break-all transition-colors hover:text-turquoise">
                {contactEmail}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-black/10 py-6 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
          <p className="text-sm text-ink/70">{t.footer.copyright}</p>
          <StoreBadges />
        </div>
      </Container>

      {/* The name across the whole width, cut by the bottom edge. */}
      <Container className="pt-8">
        <Reveal variant="rise">
          <svg viewBox="0 0 1000 200" aria-hidden className="block w-full">
            <defs>
              {/* Measured on the drawing, not the letters, whose lower part is cut off. */}
              <linearGradient id="footer-word" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="10">
                <stop offset="0" stopColor="#b8f5f3" />
                <stop offset="0.45" stopColor="#00dbdb" />
                <stop offset="1" stopColor="#006f80" />
              </linearGradient>
            </defs>
            <text
              x="-22"
              y="232"
              textLength="1026"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footer-word)"
              className="text-[300px] font-bold"
            >
              FitNest
            </text>
          </svg>
        </Reveal>
      </Container>
      <CookieSettings open={cookiesOpen} onOpen={() => setCookiesOpen(true)} onClose={() => setCookiesOpen(false)} />
    </footer>
  );
};

export default Footer;
