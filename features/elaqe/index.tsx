import { AppleLogoIcon, ArrowUpRightIcon, GooglePlayLogoIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import {
  APP_STORE_URL,
  GOOGLE_PLAY_URL,
  WHATSAPP_CONTACT_HREF,
  WHATSAPP_CONTACT_PHONE,
} from "@/lib/constants/app-links";
import type { Messages } from "@/lib/i18n/messages";

const links = [
  { href: APP_STORE_URL, label: "App Store", detail: "iPhone", Icon: AppleLogoIcon },
  { href: GOOGLE_PLAY_URL, label: "Google Play", detail: "Android", Icon: GooglePlayLogoIcon },
  { href: WHATSAPP_CONTACT_HREF, label: "WhatsApp", detail: WHATSAPP_CONTACT_PHONE, Icon: WhatsappLogoIcon },
];

const ElaqeLinksPage = ({ t }: { t: Messages["links"] }) => (
  <section className="flex min-h-[calc(100svh-var(--fn-navbar-height,5.5rem))] flex-col items-center gap-5 overflow-x-clip bg-page px-5 pt-4 pb-10 text-heading md:justify-center md:gap-10 md:py-8">
    {/* Small on phones, so the cookie bar of a first visit does not cover the last button. */}
    <Image
      src="/images/fitnest-3d.webp"
      alt="FitNest"
      width={974}
      height={977}
      preload
      sizes="(min-width: 768px) 24rem, 10rem"
      className="size-[min(10rem,18svh)] object-contain md:size-[min(24rem,42svh)]"
    />
    <h1 className="text-center text-2xl leading-tight font-medium text-balance md:text-5xl">{t.title}</h1>
    <nav aria-label={t.title} className="grid w-full max-w-5xl gap-3 md:grid-cols-3 md:gap-4">
      {links.map(({ href, label, detail, Icon }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-2xl bg-brand px-5 py-4 text-white transition-colors hover:bg-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current dark:bg-cyan dark:text-brand dark:hover:bg-white"
        >
          <Icon aria-hidden weight="fill" className="size-9 shrink-0 text-cyan dark:text-brand" />
          <span className="min-w-0 flex-1">
            <span className="block text-lg leading-6 font-semibold">{label}</span>
            <span className="block text-sm leading-5 whitespace-nowrap tabular-nums opacity-80">{detail}</span>
          </span>
          <ArrowUpRightIcon
            aria-hidden
            className="size-5 shrink-0 transition-transform md:max-lg:hidden motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </a>
      ))}
    </nav>
  </section>
);

export default ElaqeLinksPage;
