import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { getMessages } from "@/lib/i18n/server";
import PinnedRow from "@/components/animation/PinnedRow";
import Container from "@/components/common/Container";
import { Stagger } from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import StepArt from "../components/StepArt";

const HowItWorks = async () => {
  const { messages } = await getMessages();
  const t = messages.home;

  return (
    <section id="how-it-works" className="scroll-mt-28 overflow-x-clip bg-page py-section">
      <PinnedRow>
        <Container className="flex flex-col gap-12">
          <SectionHeading title={t.howHeading} centered />

          <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" itemClassName="fn-step" delay={0.18}>
            {t.howItems.map((item, index) => (
              <article
                key={item.title}
                className="relative flex h-full flex-col items-center rounded-3xl bg-[color-mix(in_srgb,black_4%,var(--fn-page))] p-6 text-center dark:bg-[color-mix(in_srgb,white_5%,var(--fn-page))]"
              >
                <p className="text-sm text-title">{item.step}</p>
                <h3 className="mt-1 text-xl text-heading">{item.title}</h3>
                <div className="w-full flex-1">
                  <StepArt step={index} chips={t.howQrChips} />
                </div>
                <p className="text-sm text-title">{item.tag}</p>
                {/* Belongs to the left-hand card, which lies above the next one. */}
                {index < t.howItems.length - 1 && (
                  <span
                    aria-hidden
                    className="fn-step-arrow absolute top-1/2 -right-8 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-2xl bg-page lg:flex"
                  >
                    <span className="flex size-7 items-center justify-center rounded-lg bg-brand text-white dark:bg-white/15">
                      <ArrowRightIcon size={14} weight="bold" />
                    </span>
                  </span>
                )}
              </article>
            ))}
          </Stagger>
        </Container>
      </PinnedRow>
    </section>
  );
};

export default HowItWorks;
