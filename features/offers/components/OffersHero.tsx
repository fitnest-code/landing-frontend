import { getMessages } from "@/lib/i18n/server";

const OffersHero = async () => {
  const { messages } = await getMessages();
  const t = messages.offers;

  return (
    <header className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
      <h1 className="text-[2rem] leading-[1.2] font-medium text-balance md:whitespace-pre-line text-heading md:text-5xl">
        {t.heroTitle}
      </h1>
      <p className="max-w-xl text-base leading-7 text-pretty text-desc-2 md:text-lg dark:text-title">
        {t.heroDescription}
      </p>
    </header>
  );
};

export default OffersHero;
