"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import PartnerForm from "@/features/partner/PartnerForm";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import ContactForm from "./ContactForm";

/** A question and a gym application go to different lists in the admin panel, so each has its own form. */
const ContactForms = ({ forPartner }: { forPartner: boolean }) => {
  const { t } = useI18n();
  const [partner, setPartner] = useState(forPartner);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-7 rounded-3xl border border-border-muted bg-surface p-5 sm:p-8">
        <div className="grid gap-1 rounded-2xl bg-ink/5 p-1 sm:grid-cols-2">
          {[
            { label: t.contact.questionTab, value: false },
            { label: t.contact.partnerTab, value: true },
          ].map(({ label, value }) => (
            <button
              key={label}
              type="button"
              aria-pressed={partner === value}
              onClick={() => setPartner(value)}
              className={cn(
                "relative cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-cyan",
                partner === value ? "text-brand" : "text-title hover:text-ink",
              )}
            >
              {partner === value && (
                <motion.span
                  layoutId="contact-tab"
                  className="absolute inset-0 bg-cyan"
                  style={{ borderRadius: 12 }}
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
        <motion.div
          key={String(partner)}
          initial={{ opacity: 0, x: partner ? 24 : -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {partner ? <PartnerForm /> : <ContactForm />}
        </motion.div>
      </div>
    </MotionConfig>
  );
};

export default ContactForms;
