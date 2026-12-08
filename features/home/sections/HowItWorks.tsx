import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { getMessages } from "@/lib/i18n/server";
import Container from "@/components/common/Container";
import Reveal, { Stagger } from "../components/Reveal";
import StepArt from "../components/StepArt";

const HowItWorks = async () => {
  const { messages } = await getMessages();
  const t = messages.home;

  return (
    <section id="how-it-works" className="scroll-mt-28 overflow-x-clip bg-page py-16 md:py-24">
      <Container className="flex flex-col gap-12">
        <Reveal variant="up" className="flex flex-col items-center gap-5 text-center">
          <h2 className="whitespace-pre-line text-[2rem] leading-[1.2] text-heading md:text-5xl">
            {t.howHeading}
          </h2>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" delay={0.18}>
          {t.howItems.map((item, index) => (
            <article
              key={item.title}
              className="relative flex h-full flex-col items-start rounded-3xl bg-black/[0.04] p-6 dark:bg-white/5"
            >
              <p className="text-sm text-title">{item.step}</p>
              <h3 className="mt-1 text-xl text-heading">{item.title}</h3>
              <div className="w-full flex-1">
                <StepArt step={index} chips={t.howQrChips} />
              </div>
              <p className="rounded-xl bg-surface px-4 py-2 text-sm text-heading">{item.tag}</p>
              {/* Belongs to the right-hand card: the next card would paint over the previous one's. */}
              {index > 0 && (
                <span
                  aria-hidden
                  className="absolute top-1/2 -left-7 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-page lg:flex"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-cyan text-brand">
                    <ArrowRightIcon size={14} weight="bold" />
                  </span>
                </span>
              )}
            </article>
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default HowItWorks;
