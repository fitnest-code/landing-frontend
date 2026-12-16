import Container from "@/components/common/Container";
import type { LandingLegalDocument } from "@/lib/api/landing";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import LegalBanner from "./LegalBanner";
import { formatLegalUpdatedAt } from "./legal-content";
import { parseLegalText, type LegalBlock } from "./parse-legal-text";

type LegalDocumentViewProps = {
  locale: Locale;
  title: string;
  subtitle: string;
  updatedLabel: string;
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

const LegalDocumentView = ({ locale, title, subtitle, updatedLabel, empty, document }: LegalDocumentViewProps) => {
  const formattedDate = formatLegalUpdatedAt(document?.updatedAt, locale);
  const sections = parseLegalText(document?.content?.trim() ?? "");

  return (
    <div className="bg-page pt-6 pb-section text-ink md:pt-8">
      <Container className="flex flex-col gap-12 md:gap-20">
        <LegalBanner title={title} updated={formattedDate ? `${updatedLabel} ${formattedDate}` : undefined} />
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 md:gap-14">
          <p className="text-lg leading-8 text-heading md:text-xl md:leading-9">{subtitle.replace("\n", " ")}</p>
          {sections.length > 0 ? (
            sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-[calc(var(--fn-navbar-height)+1.5rem)]"
              >
                {section.title && (
                  <h2 className="pb-5 text-2xl leading-snug font-medium text-balance text-heading md:text-[1.75rem]">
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
      </Container>
    </div>
  );
};

export default LegalDocumentView;
