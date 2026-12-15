import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Container from "@/components/common/Container";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import SectionHeading from "../components/SectionHeading";

const BUTTON =
  "inline-flex items-center gap-3 rounded-full px-7 py-3.5 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan";

const PartnerBanner = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.partner;

  return (
    <section className="bg-page px-3 py-section md:px-5">
      {/* Dark in both themes, with light rising from the bottom and the right corner. */}
      <div className="relative isolate overflow-hidden rounded-3xl bg-[radial-gradient(60%_70%_at_50%_115%,rgb(0_219_219/0.4),transparent),linear-gradient(115deg,#011729_15%,#04344a_60%,#067c88)] py-16 md:py-24">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[4rem_4rem] bg-center mask-[radial-gradient(closest-side,black,transparent)]"
        />
        <Container className="flex flex-col items-center gap-8">
          <p className="rounded-full border border-white/20 bg-white/10 px-5 py-1.5 text-sm font-medium text-white">
            {t.eyebrow}
          </p>
          <SectionHeading centered light title={t.title} description={t.description} descriptionClassName="text-white/75" />
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={addLocaleToPathname("/partner", locale)}
              className={`${BUTTON} group bg-cyan text-brand transition-shadow duration-300 hover:shadow-[0_8px_32px_rgba(0,219,219,0.4)]`}
            >
              {t.heroCta}
              <ArrowRightIcon
                aria-hidden
                weight="bold"
                className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />
            </Link>
            <Link
              href={addLocaleToPathname("/contact", locale)}
              className={`${BUTTON} border border-white/25 text-white transition-colors duration-300 hover:bg-white/10`}
            >
              <PhoneIcon aria-hidden size={18} />
              {messages.footer.contact}
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default PartnerBanner;
