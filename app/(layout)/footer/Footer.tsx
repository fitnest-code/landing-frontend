"use client";

import { useState } from "react";
import Image from "next/image";
import facebookIcon from "@/public/icons/facebook.svg";
import instagramIcon from "@/public/icons/instagram.svg";
import linkedinIcon from "@/public/icons/linkedin.svg";
import tiktokIcon from "@/public/icons/tiktok.svg";
import yticon from "@/public/icons/youtube.svg";
import Link from "next/link";
import CookieSettings from "@/components/analytics/CookieSettings";
import Container from "@/components/common/Container";
import { useI18n } from "@/lib/i18n/provider";
import { addLocaleToPathname, stripLocaleFromPathname } from "@/lib/i18n/config";
import { usePathname } from "next/navigation";
import StoreBadges from "@/features/home/components/StoreBadges";
import FooterWord from "./FooterWord";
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
    return active ? "text-teal-ink" : "transition-colors hover:text-teal-ink";
  };

  const to = (path: string) => addLocaleToPathname(path, locale);
  const columns = [
    {
      title: t.footer.platform,
      links: [
        { label: t.footer.howItWorks, href: `${homePath}#how-it-works` },
        { label: t.footer.halls, href: to("/fitness-centers") },
        { label: t.footer.fitStore, href: to("/fit-market") },
        { label: t.footer.plans, href: to("/offers") },
        { label: t.nav.allPayments, href: to("/payment-options") },
        { label: t.footer.bmi, href: to("/bmi") },
      ],
    },
    {
      title: t.footer.company,
      links: [
        { label: t.footer.about, href: to("/about") },
        { label: t.footer.news, href: to("/news") },
        { label: t.footer.faq, href: to("/faq") },
        { label: t.footer.contact, href: to("/contact") },
        { label: t.feedback.title, href: to("/feedback") },
      ],
    },
    {
      title: t.footer.partnership,
      links: [
        { label: t.footer.becomePartner, href: to("/partner") },
        { label: t.footer.corporate, href: to("/corporate") },
      ],
    },
  ];
  const legalLinks = [
    { label: t.footer.privacy, href: to("/privacy") },
    { label: t.footer.terms, href: to("/terms") },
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
              </ul>
            </nav>
          ))}

          <div className="flex flex-col gap-5">
            <p className="text-xs text-ink/70">{t.footer.contact}</p>
            <div className="flex flex-col items-start gap-4 text-sm">
              <a href={toTelHref(contactPhone)} className="transition-colors hover:text-teal-ink">
                {contactPhone}
              </a>
              <a href={toMailtoHref(contactEmail)} className="break-all transition-colors hover:text-teal-ink">
                {contactEmail}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-black/10 py-6 lg:flex-row lg:items-center lg:justify-between dark:border-white/10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink/70">
            <p className="max-sm:w-full">{t.footer.copyright}</p>
            {legalLinks.map((item) => (
              <Link key={item.href} href={item.href} className={footerLinkClass(item.href)}>
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setCookiesOpen(true)}
              className="cursor-pointer transition-colors hover:text-teal-ink"
            >
              {t.cookies.title}
            </button>
          </div>
          <StoreBadges />
        </div>
      </Container>

      <Container className="pt-8">
        <FooterWord />
      </Container>
      <CookieSettings open={cookiesOpen} onOpen={() => setCookiesOpen(true)} onClose={() => setCookiesOpen(false)} />
    </footer>
  );
};

export default Footer;
