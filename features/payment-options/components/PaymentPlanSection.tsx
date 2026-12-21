import Image from "next/image";
import { CheckIcon } from "@phosphor-icons/react/ssr";
import Container from "@/components/common/Container";
import { Reveal } from "@/components/animation";
import { cn } from "@/lib/utils";

type PaymentPlanSectionProps = {
  image: string;
  background: string;
  title: string;
  description: string;
  facts: { label: string; value: string }[];
  notes: string[];
  listTitle: string;
  items: { title: string; description?: string }[];
};

/** The bank's own "pay in parts" offer, under its campaign banner. */
const PaymentPlanSection = ({
  image,
  background,
  title,
  description,
  facts,
  notes,
  listTitle,
  items,
}: PaymentPlanSectionProps) => (
  <section className="pt-section">
    <Container>
      <Reveal variant="rise">
        <div className="overflow-hidden rounded-3xl border border-border-muted bg-surface">
          <div
            className={cn(
              "relative flex flex-col text-white lg:aspect-[1920/799] lg:justify-center",
              background,
            )}
          >
            <Image
              src={image}
              alt=""
              width={1920}
              height={799}
              sizes="(min-width: 1024px) 90vw, 180vw"
              className="h-[200px] w-full object-cover object-right sm:h-[300px] lg:absolute lg:inset-0 lg:h-full"
            />
            <div className="relative flex flex-col gap-4 p-6 md:p-10 lg:max-w-[52%] lg:p-14">
              <h2 className="text-[2rem] leading-[1.15] font-medium text-balance md:text-5xl">{title}</h2>
              <p className="max-w-md text-base leading-7 text-pretty text-white/90 md:text-lg">{description}</p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-border-muted p-6 md:p-10 lg:grid-cols-4 lg:px-14">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="text-base text-desc-2 dark:text-title">{fact.label}</dt>
                <dd className="text-xl font-medium text-balance text-heading md:text-2xl">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-10 p-6 md:p-10 lg:grid-cols-2 lg:px-14">
            <div className="flex flex-col gap-5">
              <h3 className="text-xl font-medium text-heading">{listTitle}</h3>
              <ul className="flex flex-col gap-4">
                {items.map((item) => (
                  <li key={item.title} className="flex items-start gap-3 text-base leading-7 text-ink">
                    <CheckIcon aria-hidden weight="bold" className="mt-1.5 size-4 shrink-0 text-turquoise" />
                    <span>
                      {item.title}
                      {item.description && (
                        <span className="block text-desc-2 dark:text-title">{item.description}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="flex flex-col gap-4 lg:items-end lg:justify-end">
              {notes.map((note) => (
                <li
                  key={note}
                  className="w-full rounded-2xl bg-black/[0.04] px-6 py-5 text-lg leading-7 font-medium text-heading dark:bg-white/5"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Container>
  </section>
);

export default PaymentPlanSection;
