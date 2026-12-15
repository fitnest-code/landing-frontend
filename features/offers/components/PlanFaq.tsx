import * as Accordion from "@radix-ui/react-accordion";
import Link from "next/link";
import { MinusSignCircleIcon, PlusSignCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";

const PlanFaq = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.offers.faq;

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-10">
      <header className="flex flex-col gap-3 text-center">
        <h2 className="text-[1.75rem] leading-[1.2] font-medium text-balance text-heading md:text-4xl">{t.title}</h2>
        <p className="text-base text-pretty text-desc-2 dark:text-title">{t.description}</p>
      </header>
      <Accordion.Root type="single" collapsible defaultValue="0" className="w-full">
        {t.items.map(({ question, answer }, index) => (
          <Accordion.Item key={question} value={String(index)} className="border-b border-border-muted">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-6 rounded-lg py-6 text-left text-lg font-medium text-heading focus-visible:outline-2 focus-visible:outline-cyan">
                {question}
                <span aria-hidden className="shrink-0 text-desc-2 transition-colors group-hover:text-turquoise dark:text-title">
                  <HugeiconsIcon icon={PlusSignCircleIcon} size={24} className="group-data-[state=open]:hidden" />
                  <HugeiconsIcon icon={MinusSignCircleIcon} size={24} className="hidden group-data-[state=open]:block" />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none">
              <p className="pr-12 pb-6 text-base leading-7 text-pretty text-desc-2 dark:text-title">{answer}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
      <Link
        href={addLocaleToPathname("/contact", locale)}
        className="flex min-h-12 items-center rounded-full bg-surface px-6 text-base font-medium text-heading shadow-[0_4px_16px_rgba(2,22,42,0.1)] transition-colors duration-300 hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan dark:bg-white/10 dark:hover:bg-white dark:hover:text-brand"
      >
        {t.contact}
      </Link>
    </section>
  );
};

export default PlanFaq;
