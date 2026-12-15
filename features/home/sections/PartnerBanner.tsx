import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Container from "@/components/common/Container";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import SectionHeading from "../components/SectionHeading";

const BUTTON =
  "inline-flex items-center gap-2 rounded-full py-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan transition-colors";

const PartnerBanner = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.partner;

  return (
    <section className="bg-page px-3 pt-section md:px-5">
      <div className="rounded-3xl bg-[linear-gradient(135deg,#011729_0%,#0a2a47_60%,#14426a_100%)] py-14 md:py-16">
        <Container className="flex flex-col items-center gap-5">
          <SectionHeading
            centered
            title={t.title}
            description={t.description}
            titleClassName="max-w-none font-medium tracking-tight text-white md:text-[2.65rem]"
            descriptionClassName="max-w-lg text-[15px] leading-relaxed text-white/75 md:text-[15px]"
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
      </div>
    </section>
  );
};

export default PartnerBanner;
