import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import FocusZoom from "@/components/animation/FocusZoom";
import Container from "@/components/common/Container";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import SectionHeading from "../components/SectionHeading";

const BUTTON =
  "inline-flex items-center gap-2 rounded-xl py-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan transition-colors";

const PartnerBanner = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.partner;

  return (
    <section className="bg-page pt-section">
      <FocusZoom
        background={
          <>
            <Image src="/images/dark/weights.webp" alt="" fill sizes="100vw" className="-z-10 hidden object-cover dark:block" />
            <Image src="/images/light/recreation.webp" alt="" fill sizes="100vw" className="-z-10 object-cover dark:hidden" />
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(closest-side,rgb(241_248_251/0.88)_35%,rgb(241_248_251/0.3))] dark:bg-brand/40 dark:bg-none" />
          </>
        }
      >
        <Container className="flex flex-col items-center gap-5 py-20">
          <SectionHeading
            centered
            title={t.title}
            description={t.description}
            titleClassName="max-w-none font-medium tracking-tight text-heading lg:text-6xl"
            descriptionClassName="max-w-lg text-ink/80 dark:text-white/85"
          />
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            <Link
              href={addLocaleToPathname("/partner", locale)}
              className={`${BUTTON} bg-cyan px-6 font-semibold text-brand hover:bg-[#5cebeb]`}
            >
              {t.heroCta}
              <ArrowRightIcon aria-hidden weight="bold" size={16} />
            </Link>
            <Link
              href={addLocaleToPathname("/contact", locale)}
              className={`${BUTTON} border border-ink/20 bg-white/60 px-5 font-medium text-heading hover:bg-white dark:border-white/25 dark:bg-transparent dark:hover:border-white/40 dark:hover:bg-white/10`}
            >
              <PhoneIcon aria-hidden size={16} />
              {messages.footer.contact}
            </Link>
          </div>
        </Container>
      </FocusZoom>
    </section>
  );
};

export default PartnerBanner;
