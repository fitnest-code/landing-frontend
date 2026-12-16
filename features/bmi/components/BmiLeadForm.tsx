"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { FormError, FormSuccess, withPhone } from "@/components/common/FormFeedback";
import { addLocaleToPathname } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";
import { sendForm } from "@/lib/api/landing-client";
import type { LandingGoal } from "@/lib/api/landing";
import { useGoals } from "../hooks/use-goals";
import {
  AGE,
  calculateBmi,
  formatFullPhone,
  isValidOptionalEmail,
  isValidPhone,
  isWithin,
  normalizePhoneInput,
  PHONE_PREFIX,
  type Gender,
} from "../lib/bmi-utils";
import { goalIcon, mapApiGoal, type DisplayGoal } from "../lib/goal-display";
import GoalOption from "./GoalOption";

type Props = {
  height: string;
  weight: string;
  age: string;
  gender: Gender | null;
  onMissingMetrics: () => void;
  initialGoals?: LandingGoal[];
  initialLocale?: string;
};

const fieldClass =
  "mt-2 flex h-14 items-center gap-2 rounded-2xl bg-page px-5 text-base text-heading transition-shadow focus-within:ring-2 focus-within:ring-cyan has-aria-invalid:ring-2 has-aria-invalid:ring-energy dark:bg-white/5";
const inputClass = "w-full min-w-0 bg-transparent outline-none placeholder:text-title";

const ErrorText = ({ children }: { children: React.ReactNode }) => (
  <p role="alert" className="mt-2 text-sm text-energy">
    {children}
  </p>
);

const BmiLeadForm = ({ height, weight, age, gender, onMissingMetrics, initialGoals, initialLocale }: Props) => {
  const { t, locale } = useI18n();
  const { data: apiGoals = [], isLoading } = useGoals(locale, { initialGoals, initialLocale });
  const [goalIds, setGoalIds] = useState<string[]>([]);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [showErrors, setShowErrors] = useState(false);

  const goals = useMemo<DisplayGoal[]>(() => {
    if (apiGoals.length > 0) return apiGoals.map(mapApiGoal);
    if (isLoading) return [];
    return t.bmi.goals.map(({ id, title }) => ({ id, title, imageSrc: null, icon: goalIcon(id) }));
  }, [apiGoals, isLoading, t.bmi.goals]);

  const errors = {
    metrics: calculateBmi(height, weight) === null,
    goal: goalIds.length === 0,
    phone: !isValidPhone(phone),
    email: !isValidOptionalEmail(email),
    consent: !consent,
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setShowErrors(true);
    if (Object.values(errors).some(Boolean) || status === "sending") return;

    const selected = goals.filter((goal) => goalIds.includes(goal.id));
    setStatus("sending");
    const ok = await sendForm("bmi-requests", {
      phone: formatFullPhone(phone),
      email,
      goalCode: selected.map((goal) => goal.id).join(","),
      goalTitle: selected.map((goal) => goal.title).join(", "),
      heightCm: Number(height),
      weightKg: Number(weight),
      age: isWithin(age, AGE) ? Number(age) : undefined,
      gender: gender ?? undefined,
      consent: true,
    });
    setStatus(ok ? "success" : "error");
  };

  if (status === "success") {
    return <FormSuccess title={t.bmi.contactSuccessTitle} body={withPhone(t.bmi.contactSuccess)} />;
  }

  return (
    <section className="flex flex-col gap-10 rounded-3xl bg-surface p-6 py-10 sm:p-10 xl:p-14">
      <header className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-[1.75rem] leading-[1.2] font-medium text-balance text-heading md:text-4xl">{t.bmi.goalsTitle}</h2>
        <p className="max-w-lg text-base leading-7 text-balance text-desc-2 dark:text-title">{t.bmi.goalsDescription}</p>
      </header>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-8">
        <fieldset>
          <legend className="text-sm text-desc-2 dark:text-title">{t.bmi.goalLabel}</legend>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-5">
            {goals.map((goal) => (
              <GoalOption
                key={goal.id}
                goal={goal}
                checked={goalIds.includes(goal.id)}
                onChange={() =>
                  setGoalIds((current) =>
                    current.includes(goal.id) ? current.filter((id) => id !== goal.id) : [...current, goal.id],
                  )
                }
              />
            ))}
          </div>
          {showErrors && errors.goal && <ErrorText>{t.bmi.goalError}</ErrorText>}
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="bmi-phone" className="text-sm text-desc-2 dark:text-title">
              {t.bmi.phone}
            </label>
            <div className={fieldClass}>
              <span>{PHONE_PREFIX}</span>
              <input
                id="bmi-phone"
                value={phone}
                onChange={(event) => setPhone(normalizePhoneInput(event.target.value))}
                type="tel"
                autoComplete="tel"
                placeholder="501234567"
                aria-invalid={(showErrors && errors.phone) || undefined}
                className={inputClass}
              />
            </div>
            {showErrors && errors.phone && <ErrorText>{t.bmi.phoneError}</ErrorText>}
          </div>
          <div>
            <label htmlFor="bmi-email" className="text-sm text-desc-2 dark:text-title">
              {t.bmi.email}
            </label>
            <div className={fieldClass}>
              <input
                id="bmi-email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                autoComplete="email"
                maxLength={120}
                placeholder="ad@mail.com"
                aria-invalid={(showErrors && errors.email) || undefined}
                className={inputClass}
              />
            </div>
            {showErrors && errors.email && <ErrorText>{t.bmi.emailError}</ErrorText>}
          </div>
        </div>

        <div>
          <div className="flex items-start gap-3 text-sm leading-6 text-desc-2 dark:text-title">
            <input
              id="bmi-consent"
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand dark:accent-cyan"
            />
            <p>
              <label htmlFor="bmi-consent" className="cursor-pointer">
                {t.bmi.consent}
              </label>{" "}
              <Link
                href={addLocaleToPathname("/privacy", locale)}
                className="text-heading underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current"
              >
                {t.bmi.privacy}
              </Link>
            </p>
          </div>
          {showErrors && errors.consent && <ErrorText>{t.bmi.consentError}</ErrorText>}
        </div>

        <div className="flex flex-col gap-4">
          {showErrors && errors.metrics && (
            <button
              type="button"
              onClick={onMissingMetrics}
              className="cursor-pointer self-start text-left text-sm text-energy underline underline-offset-4"
            >
              {t.bmi.metricsError}
            </button>
          )}
          {status === "error" && <FormError title={t.bmi.contactErrorTitle} body={t.bmi.contactError} />}
          <button
            type="submit"
            disabled={status === "sending"}
            className="flex min-h-14 w-full cursor-pointer items-center justify-center rounded-full bg-brand px-8 text-base font-medium text-white transition-colors duration-300 hover:bg-cyan hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:pointer-events-none disabled:opacity-60 dark:bg-cyan dark:text-brand dark:hover:bg-white"
          >
            {status === "sending" ? t.bmi.contactSending : t.bmi.contactCta}
          </button>
        </div>
      </form>
    </section>
  );
};

export default BmiLeadForm;
