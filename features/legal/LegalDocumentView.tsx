import Link from "next/link";
import Container from "@/components/common/Container";
import SectionHeading from "@/features/home/components/SectionHeading";
import type { LandingLegalDocument } from "@/lib/api/landing";
import { addLocaleToPathname, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";
import { cn } from "@/lib/utils";
import LegalContents from "./LegalContents";
import { formatLegalUpdatedAt } from "./legal-content";
import { parseLegalText, type LegalBlock } from "./parse-legal-text";

type LegalDocumentViewProps = {
  locale: Locale;
  current: "privacy" | "terms";
  title: string;
  subtitle: string;
  updatedLabel: string;
  contentsLabel: string;
  empty: string;
  document: LandingLegalDocument | null;
};

const TEXT = "text-base leading-7 text-ink/85 md:text-[1.0625rem] md:leading-8";

const INDENT = ["", "pl-6 md:pl-14", "pl-10 md:pl-24"];

const Block = ({ marker, level, term, text }: LegalBlock) => (
  <div className={cn("flex gap-3 md:gap-4", INDENT[level])}>
    {marker && (
      <span className="min-w-7 shrink-0 font-medium text-heading tabular-nums md:min-w-10">{marker}</span>
    )}
    <p className="min-w-0 break-words">
      {term && <strong className="font-medium text-heading">{term} – </strong>}
      {text}
    </p>
  </div>
);

const LegalDocumentView = async ({
  locale,
  current,
  title,
  subtitle,
  updatedLabel,
  contentsLabel,
  empty,
  document,
}: LegalDocumentViewProps) => {
  const { messages } = await getMessages(locale);
  const formattedDate = formatLegalUpdatedAt(document?.updatedAt, locale);
  const sections = parseLegalText(document?.content?.trim() ?? "");
  const titled = sections.flatMap(({ id, number, title: sectionTitle }) =>
    sectionTitle ? [{ id, number, title: sectionTitle }] : [],
  );

  return (
    <div className="bg-page pt-12 pb-section text-ink md:pt-20">
      <Container className="flex flex-col gap-12 md:gap-16">
        <header className="flex flex-col items-center gap-8">
          <SectionHeading title={title} description={subtitle.replace("\n", " ")} titleAs="h1" centered />
          <nav className="flex flex-wrap justify-center gap-1 rounded-3xl bg-black/[0.04] p-1.5 sm:rounded-full dark:bg-white/5">
            {(["privacy", "terms"] as const).map((page) => (
              <Link
                key={page}
                href={addLocaleToPathname(`/${page}`, locale)}
                aria-current={page === current ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-full px-5 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:text-base",
                  page === current
                    ? "bg-brand text-white dark:bg-cyan dark:text-brand"
                    : "text-heading hover:bg-white dark:hover:bg-white/15",
                )}
              >
                {messages[page].title}
              </Link>
            ))}
          </nav>
          {formattedDate && (
            <p className="text-sm text-desc-2 dark:text-title">
              {updatedLabel} {formattedDate}
            </p>
          )}
        </header>

        <div
          className={cn(
            titled.length > 1
              ? "grid items-start gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16 xl:gap-24"
              : "mx-auto w-full max-w-3xl",
          )}
        >
          {titled.length > 1 && (
            // Stretched, so the list inside has room to stay in view.
            <aside className="self-stretch">
              <LegalContents label={contentsLabel} sections={titled} />
            </aside>
          )}
          <div className="max-w-3xl">
            {sections.length > 0 ? (
              sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-[calc(var(--fn-navbar-height)+1.5rem)] border-b border-border-muted py-10 first:pt-0 last:border-b-0 last:pb-0"
                >
                  {section.title && (
                    <h2 className="pb-6 text-2xl leading-snug font-medium text-balance text-heading md:text-[1.75rem]">
                      {section.number && `${section.number}. `}
                      {section.title}
                    </h2>
                  )}
                  <div className={cn("flex flex-col gap-4", TEXT)}>
                    {section.blocks.map((block, index) => (
                      <Block key={index} {...block} />
                    ))}
                  </div>
                </section>
              ))
            ) : (
              <p className={TEXT}>{empty}</p>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default LegalDocumentView;
