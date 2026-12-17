import Image from "next/image";
import { ClockIcon, EnvelopeSimpleIcon, MapPinIcon, PhoneIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import Container from "@/components/common/Container";
import SectionHeading from "@/features/home/components/SectionHeading";
import { getLandingContact } from "@/lib/api/landing-server";
import { CONTACT_EMAIL, CONTACT_PHONE, toMailtoHref, toTelHref, WHATSAPP_CONTACT_HREF } from "@/lib/constants/app-links";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import { cn } from "@/lib/utils";
import ContactForms, { type ContactTopic } from "./ContactForms";

const CARD = "rounded-3xl border border-border-muted bg-surface";
const BUTTON =
  "flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan";

type ContactPageProps = {
  locale: Locale;
  /** The form that is open at first. */
  topic: ContactTopic;
};

const ContactPage = async ({ locale, topic }: ContactPageProps) => {
  const [{ messages }, contact] = await Promise.all([getMessages(locale), getLandingContact()]);
  const t = messages.contact;
  const email = contact.email || CONTACT_EMAIL;
  const phone = contact.phone || CONTACT_PHONE;

  const details = [
    { Icon: EnvelopeSimpleIcon, label: t.emailLabel, value: email, href: toMailtoHref(email) },
    { Icon: PhoneIcon, label: t.phoneLabel, value: phone, href: toTelHref(phone) },
    { Icon: MapPinIcon, label: t.addressLabel, value: t.address },
  ];

  return (
    <div className="overflow-x-clip bg-page text-ink">
      <section className="bg-[radial-gradient(60%_420px_at_50%_0,rgb(0_219_219/0.16),transparent)] pt-14 pb-section md:pt-20">
        <Container className="flex flex-col gap-5">
          <SectionHeading centered titleAs="h1" title={t.title} description={t.description} />

          <ul className="mt-7 grid gap-5 md:grid-cols-3">
            {details.map(({ Icon, label, value, href }) => (
              <li key={label} className={cn(CARD, "flex items-center gap-4 p-5 md:flex-col md:items-start md:p-6")}>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-turquoise/15 text-turquoise">
                  <Icon aria-hidden size={24} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm leading-6 text-title">{label}</p>
                  {href ? (
                    <a href={href} className="text-base font-semibold break-words text-ink transition-colors hover:text-turquoise md:text-lg">
                      {value}
                    </a>
                  ) : (
                    <p className="text-base font-semibold text-ink md:text-lg">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* The key opens the right form also when only the address changes. */}
            <ContactForms key={topic} initialTopic={topic} />
            <div className="relative isolate flex min-h-96 flex-col justify-end gap-6 overflow-hidden rounded-3xl bg-white p-5 text-heading sm:p-8 dark:bg-brand-navy">
              <Image src="/images/dark/talk.webp" alt="" fill sizes="(min-width: 64rem) 33vw, 100vw" className="-z-20 hidden object-cover object-[60%_40%] dark:block" />
              <Image src="/images/light/talk.webp" alt="" fill sizes="(min-width: 64rem) 33vw, 100vw" className="-z-20 object-cover object-[88%_0%] dark:hidden" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-white via-white/85 via-45% to-white/0 to-75% dark:from-brand-navy dark:via-brand-navy/75 dark:to-brand-navy/10" />
              <div className="flex flex-col gap-3">
                <h2 className="text-2xl leading-tight font-medium text-balance md:text-3xl">{t.talkTitle}</h2>
                <p className="flex items-center gap-2 text-base text-ink/80 dark:text-white/85">
                  <ClockIcon aria-hidden size={20} className="text-teal-ink" />
                  <span className="sr-only">{t.hoursLabel}: </span>
                  {t.hours}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <a href={toTelHref(phone)} className={cn(BUTTON, "bg-cyan text-brand hover:bg-[#5cebeb] dark:hover:bg-white")}>
                  <PhoneIcon aria-hidden size={20} />
                  {t.callNow}
                </a>
                <a
                  href={WHATSAPP_CONTACT_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(BUTTON, "border border-ink/15 bg-white/70 hover:border-cyan hover:bg-white dark:border-white/30 dark:bg-white/10 dark:hover:bg-white/20")}
                >
                  <WhatsappLogoIcon aria-hidden size={20} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ContactPage;
