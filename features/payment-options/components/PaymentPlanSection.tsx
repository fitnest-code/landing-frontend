import type { ReactNode } from "react";
import Container from "@/components/common/Container";

type PaymentPlanSectionProps = {
  title: string;
  description: string;
  facts: { label: string; value: string }[];
  notes: { icon: string; text: string }[];
  listTitle: string;
  children: ReactNode;
};

export const PlanNote = ({ icon, text }: { icon: string; text: string }) => (
  <li className="flex items-start gap-3 text-base leading-6 text-title">
    <img src={icon} alt="" width={20} height={20} className="mt-0.5 size-5" />
    {text}
  </li>
);

const PaymentPlanSection = ({
  title,
  description,
  facts,
  notes,
  listTitle,
  children,
}: PaymentPlanSectionProps) => {
  return (
    <section className="bg-surface py-16 md:py-20">
      <Container className="flex flex-col gap-10">
        <div className="flex max-w-[640px] flex-col gap-4">
          <h2 className="font-manrope text-[30px] font-extrabold leading-[46px] text-heading">
            {title}
          </h2>
          <p className="text-base leading-6 text-title">{description}</p>
        </div>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-1 rounded-[20px] border border-border-muted bg-surface px-5 py-6 transition-shadow hover:shadow-[0px_4px_4px_rgba(0,0,0,0.25)] sm:px-[26px] sm:py-7"
            >
              <dt className="text-sm leading-5 text-title">{fact.label}</dt>
              <dd className="font-manrope text-xl font-extrabold leading-[30px] text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="flex flex-col gap-3">
          {notes.map((note) => (
            <PlanNote key={note.text} {...note} />
          ))}
        </ul>
        <div className="flex flex-col gap-3">
          <h3 className="font-manrope text-xl font-extrabold leading-[30px] text-heading">
            {listTitle}
          </h3>
          <ul className="flex flex-col gap-3">{children}</ul>
        </div>
      </Container>
    </section>
  );
};

export default PaymentPlanSection;
