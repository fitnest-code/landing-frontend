import * as Accordion from "@radix-ui/react-accordion";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

type QuestionListProps = { items: { question: string; answer: string }[]; openFirst?: boolean };

/** Questions that open on click; the first one starts open. */
const QuestionList = ({ items, openFirst = true }: QuestionListProps) => (
  <Accordion.Root type="single" collapsible defaultValue={openFirst ? "0" : undefined} className="w-full">
    {items.map(({ question, answer }, index) => (
      <Accordion.Item
        key={question}
        value={String(index)}
        className="border-b border-border-muted transition-colors duration-300 hover:border-heading/40"
      >
        <Accordion.Header>
          <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-6 rounded-lg py-6 text-left text-lg font-medium text-heading focus-visible:outline-2 focus-visible:outline-cyan">
            {question}
            {/* Fills on hover like the site's buttons; the plus turns into a cross when open. */}
            <span
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/[0.06] transition-colors duration-300 group-hover:bg-brand group-hover:text-white dark:bg-white/10 dark:group-hover:bg-white dark:group-hover:text-brand"
            >
              <HugeiconsIcon
                icon={PlusSignIcon}
                size={20}
                className="transition-transform duration-300 group-data-[state=open]:rotate-45 motion-reduce:transition-none"
              />
            </span>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none">
          <p className="max-w-3xl pr-12 pb-6 text-base leading-7 text-pretty whitespace-pre-line text-desc-2 dark:text-title">{answer}</p>
        </Accordion.Content>
      </Accordion.Item>
    ))}
  </Accordion.Root>
);

export default QuestionList;
