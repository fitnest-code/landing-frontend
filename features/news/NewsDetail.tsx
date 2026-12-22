import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/common/Container";
import { addLocaleToPathname, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import { withGymCount } from "@/lib/i18n/with-gym-count";
import { getLandingStats } from "@/lib/api/landing-server";
import { Reveal } from "@/components/animation";
import { getNewsArticle } from "./data";
import NewsDownloadCta from "./NewsDownloadCta";

type NewsDetailPageProps = {
  locale: Locale;
  slug: string;
};

const NewsDetailPage = async ({ locale, slug }: NewsDetailPageProps) => {
  const article = getNewsArticle(slug);
  if (!article) notFound();

  const [{ messages }, stats] = await Promise.all([getMessages(locale), getLandingStats()]);
  const t = messages.news;
  const newsPath = addLocaleToPathname("/news", locale);

  return (
    <div className="overflow-x-clip bg-page text-ink">
      <Container className="flex flex-col gap-3 py-10 md:py-16">
        <Link
          href={newsPath}
          className="inline-flex w-fit items-center gap-2 rounded-lg py-3 text-base font-semibold leading-6 text-teal-ink transition-colors hover:text-heading dark:text-cyan"
        >
          <img
            src="/icons/news/arrow-left.svg"
            alt=""
            width={24}
            height={24}
            className="size-6 dark:hidden"
          />
          <img
            src="/icons/news/arrow-left-dark.svg"
            alt=""
            width={24}
            height={24}
            className="hidden size-6 dark:block"
          />
          {t.backToList}
        </Link>

        <div className="flex flex-col items-center gap-10">
          <Reveal variant="blur" duration={0.8} className="w-full">
            <article className="flex w-full flex-col gap-7 px-4">
              <div className="flex flex-col gap-7">
                <div className="flex items-center gap-3 pt-3">
                  <span className="rounded-lg bg-cyan/15 px-3 py-[5px] text-xs font-bold leading-[18px] text-teal-ink dark:text-cyan">
                    {article.category[locale]}
                  </span>
                  <p className="text-sm font-semibold leading-5 text-title">
                    {article.date[locale]}
                  </p>
                </div>
                <h1 className="font-manrope text-[28px] font-extrabold leading-[1.4] text-heading md:text-[30px] md:leading-[46px]">
                  {article.title[locale]}
                </h1>
              </div>
              <div className="flex flex-col gap-[21px] pb-8 pt-3">
                {article.paragraphs[locale].map((paragraph) => (
                  <p key={paragraph} className="text-base leading-6 text-ink">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal variant="scale" duration={0.7} className="w-full">
            <div className="flex w-full flex-col gap-3 rounded-2xl bg-(image:--fn-panel) p-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex max-w-[539px] flex-col gap-3">
                <h2 className="text-2xl font-bold leading-9 text-heading">
                  {t.ctaTitle}
                </h2>
                <p className="text-base leading-6 text-ink/75 dark:text-white/80">
                  {withGymCount(t.ctaDescription, stats?.gymCount)}
                </p>
              </div>
              <NewsDownloadCta buttonText={t.ctaButton} />
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
};

export default NewsDetailPage;
