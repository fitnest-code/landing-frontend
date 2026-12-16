import Link from "next/link";
import QuestionList from "@/components/common/QuestionList";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";

const PlanFaq = async () => {
  const { messages, locale } = await getMessages();
  const t = messages.offers.faq;

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-12 md:gap-16">
      <header className="flex flex-col gap-3 text-center">
        <h2 className="text-[1.75rem] leading-[1.2] font-medium text-balance text-heading md:text-4xl">{t.title}</h2>
        <p className="text-base text-pretty text-desc-2 dark:text-title">{t.description}</p>
      </header>
      <QuestionList items={t.items} />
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
