import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Container from "@/components/common/Container";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import SectionHeading from "../components/SectionHeading";

const BUTTON =
  "inline-flex items-center gap-2 rounded-full py-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan transition-colors";

/** Same build as the closing banner on vcard.cloudraft.net, in FitNest colours. */
const PartnerBanner = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.partner;

  return (
    <section className="bg-page px-3 pt-section md:px-5">
      <div className="relative isolate overflow-hidden rounded-3xl bg-[radial-gradient(60%_80%_at_50%_120%,rgb(0_219_219/0.5),transparent_70%),linear-gradient(135deg,#011729_0%,#03344d_55%,#00788a_100%)] py-14 md:py-16">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.03)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.03)_1px,transparent_1px)] bg-size-[48px_48px]"
        />
        <Container className="flex flex-col items-center gap-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white">
            {/* Only the mark: the left third of the full logo. */}
            <span aria-hidden className="h-4 w-[15px] bg-[url(/icons/home/logo-white.svg)] bg-size-[auto_100%] bg-no-repeat" />
            {t.eyebrow}
          </p>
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
