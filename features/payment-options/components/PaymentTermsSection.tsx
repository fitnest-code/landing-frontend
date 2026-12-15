import Container from "@/components/common/Container";
import { cn } from "@/lib/utils";

type TermsRow = {
  period: string;
  fee: string;
};

type PaymentTermsSectionProps = {
  termsTitle: string;
  termsDescription: string;
  periodColumn: string;
  commissionColumn: string;
  rows: TermsRow[];
  /** Continues the section above instead of starting a new one. */
  nested?: boolean;
};

const PaymentTermsSection = ({
  termsTitle,
  termsDescription,
  periodColumn,
  commissionColumn,
  rows,
  nested = false,
}: PaymentTermsSectionProps) => {
  const TitleTag = nested ? "h3" : "h2";

  return (
    <section
      className={
        nested ? "-mt-6 pb-16 md:-mt-10 md:pb-20" : "bg-surface py-16 md:py-20"
      }
    >
      <Container className="flex flex-col gap-10">
        <div className="flex max-w-[640px] flex-col gap-4">
          <TitleTag
            className={cn(
              "font-manrope font-extrabold text-heading",
              nested ? "text-xl leading-[30px]" : "text-[30px] leading-[46px]",
            )}
          >
            {termsTitle}
          </TitleTag>
          <p
            className={cn(
              "text-base leading-6 text-title",
              !nested && "max-w-[489px]",
            )}
          >
            {termsDescription}
          </p>
        </div>
        <div className="flex justify-center">
          <div className="w-full max-w-[846px] overflow-hidden rounded-xl border border-border-muted">
            <div className="grid grid-cols-2 border-b border-border-muted bg-page">
              <div className="flex h-[60px] items-center px-3">
                <p className="text-lg font-bold leading-7 text-ink">{periodColumn}</p>
              </div>
              <div className="flex h-[60px] items-center border-l border-border-muted px-3">
                <p className="text-lg font-bold leading-7 text-ink">
                  {commissionColumn}
                </p>
              </div>
            </div>
            {rows.map((row, index) => (
              <div
                key={row.period}
                className={`grid grid-cols-2 bg-surface ${
                  index < rows.length - 1 ? "border-b border-border-muted" : ""
                }`}
              >
                <div className="flex h-[60px] items-center px-3">
                  <p className="text-lg font-bold leading-7 text-ink">{row.period}</p>
                </div>
                <div className="flex h-[60px] items-center border-l border-border-muted px-3">
                  <p className="text-lg font-bold leading-7 text-ink">{row.fee}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PaymentTermsSection;
