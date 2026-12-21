"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { contactFormSchema } from "@/schemas/schemas";
import { sendForm, type SendResult } from "@/lib/api/landing-client";
import { FIELD_CLASS } from "@/components/common/field";
import { FormSuccess, SendError, withPhone } from "@/components/common/FormFeedback";
import PillGroup from "@/components/common/PillGroup";
import { useI18n } from "@/lib/i18n/provider";
import ContactThemeIcon from "./ContactThemeIcon";

type ContactFormValues = z.infer<ReturnType<typeof contactFormSchema>>;

const FEEDBACK_KINDS = ["complaint", "suggestion", "other"] as const;

/** `feedback`: the kind is chosen with buttons at the top, and the page itself has the title. */
const ContactForm = ({ feedback = false }: { feedback?: boolean }) => {
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | SendResult>("idle");
  const [topicOpen, setTopicOpen] = useState(false);
  const topicRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema(t.forms)),
    defaultValues: {
      name: "",
      email: "",
      topic: feedback ? FEEDBACK_KINDS[0] : "",
      message: "",
    },
  });

  useEffect(() => {
    if (!topicOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!topicRef.current?.contains(event.target as Node)) setTopicOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [topicOpen]);

  const selectedTopic = t.contact.topics.find(
    (topic) => topic.value === form.watch("topic"),
  );

  async function onSubmit(values: ContactFormValues) {
    setStatus("idle");
    const result = await sendForm("contact-messages", values);
    if (result === "success") {
      form.reset();
    }
    setStatus(result);
  }

  if (status === "success") {
    return <FormSuccess title={t.contact.successTitle} body={withPhone(t.contact.success)} />;
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-7"
    >
      {feedback ? (
        <PillGroup
          label={t.feedback.requestType}
          value={form.watch("topic")}
          onChange={(kind) => form.setValue("topic", kind)}
          options={FEEDBACK_KINDS.map((kind) => ({ value: kind as string, label: t.feedback[kind] }))}
        />
      ) : (
        <div className="flex flex-col gap-1">
          <h2 className="font-manrope text-xl font-extrabold leading-[30px] text-ink">
            {t.contact.formTitle}
          </h2>
          <p className="text-sm leading-5 text-title">{t.contact.formSubtitle}</p>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <input
              {...form.register("name")}
              autoComplete="name"
              placeholder={t.contact.name}
              className={FIELD_CLASS}
            />
            {form.formState.errors.name ? (
              <span className="text-sm text-energy">{form.formState.errors.name.message}</span>
            ) : null}
          </label>
          <label className="flex flex-col gap-1">
            <input
              {...form.register("email")}
              type="email"
              autoComplete="email"
              placeholder={t.contact.email}
              className={FIELD_CLASS}
            />
            {form.formState.errors.email ? (
              <span className="text-sm text-energy">{form.formState.errors.email.message}</span>
            ) : null}
          </label>
        </div>

        {!feedback && <div ref={topicRef} className="relative">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={topicOpen}
            aria-controls={menuId}
            onClick={() => setTopicOpen((open) => !open)}
            className={`${FIELD_CLASS} flex items-center justify-between gap-3 text-left`}
          >
            <span className={selectedTopic ? "text-ink" : "text-ink/65"}>
              {selectedTopic?.label ?? t.contact.topic}
            </span>
            <ContactThemeIcon
              name="arrow-down"
              width={20}
              height={20}
              className={`size-5 shrink-0 transition-transform ${topicOpen ? "rotate-180" : ""}`}
            />
          </button>
          {topicOpen ? (
            <ul
              id={menuId}
              role="listbox"
              className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-border-muted bg-surface py-1 shadow-[0px_8px_24px_rgba(1,23,41,0.12)]"
            >
              {t.contact.topics.map((topic) => (
                <li key={topic.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={form.watch("topic") === topic.value}
                    className="flex w-full px-4 py-2.5 text-left text-base text-ink hover:bg-page"
                    onClick={() => {
                      form.setValue("topic", topic.value, { shouldValidate: true });
                      setTopicOpen(false);
                    }}
                  >
                    {topic.label}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          {form.formState.errors.topic ? (
            <span className="mt-1 block text-sm text-energy">
              {form.formState.errors.topic.message}
            </span>
          ) : null}
        </div>}

        <label className="relative flex flex-col gap-1">
          <textarea
            {...form.register("message")}
            rows={3}
            placeholder={t.contact.message}
            className={`${FIELD_CLASS} field-sizing-content max-h-72 min-h-[106px] resize-none`}
          />
          {form.formState.errors.message ? (
            <span className="text-sm text-energy">{form.formState.errors.message.message}</span>
          ) : null}
        </label>
      </div>

      <button
        type="submit"
        disabled={form.formState.isSubmitting}
        className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-button px-4 text-base font-semibold leading-6 text-white transition-colors hover:bg-cyan hover:text-brand dark:text-brand dark:hover:bg-white disabled:opacity-60"
      >
        {form.formState.isSubmitting ? t.contact.sending : t.contact.send}
      </button>
      <SendError status={status} title={t.contact.errorTitle} body={t.contact.error} />
    </form>
  );
};

export default ContactForm;
