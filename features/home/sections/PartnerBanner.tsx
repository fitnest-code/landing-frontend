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
            <Image src="/images/coach-about-hero.webp" alt="" fill sizes="100vw" className="-z-10 object-cover" />
            <div className="absolute inset-0 -z-10 bg-brand/70" />
          </>
        }
      >
        <Container className="flex flex-col items-center gap-5 py-20">
          <SectionHeading
            centered
            title={t.title}
            description={t.description}
            titleClassName="max-w-none font-medium tracking-tight text-white lg:text-6xl"
            descriptionClassName="max-w-lg text-white/85"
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
              className={`${BUTTON} border border-white/25 px-5 font-medium text-white hover:border-white/40 hover:bg-white/10`}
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
