"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import CorporateForm from "@/features/corporate/CorporateForm";
import PartnerForm from "@/features/partner/PartnerForm";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import ContactForm from "./ContactForm";

export type ContactTopic = "question" | "partner" | "corporate";

/** Each topic asks for other details, so each has its own form. */
const ContactForms = ({ initialTopic }: { initialTopic: ContactTopic }) => {
  const { t } = useI18n();
  const [topic, setTopic] = useState(initialTopic);
  const tabs: { label: string; value: ContactTopic }[] = [
    { label: t.contact.questionTab, value: "question" },
    { label: t.contact.partnerTab, value: "partner" },
    { label: t.footer.corporate, value: "corporate" },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-7 rounded-3xl lg:col-span-2 border border-border-muted bg-surface p-5 sm:p-8">
        <div className="grid gap-1 rounded-2xl bg-ink/5 p-1 sm:grid-cols-3">
          {tabs.map(({ label, value }) => (
            <button
              key={label}
              type="button"
              aria-pressed={topic === value}
              onClick={() => setTopic(value)}
              className={cn(
                "relative cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-cyan",
                topic === value ? "text-brand" : "text-title hover:text-ink",
              )}
            >
              {topic === value && (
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
          key={topic}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {topic === "question" && <ContactForm />}
          {topic === "partner" && <PartnerForm />}
          {/* The card around the tabs is already its frame. */}
          {topic === "corporate" && <CorporateForm className="rounded-none border-0 bg-transparent p-0 sm:p-0" />}
        </motion.div>
      </div>
    </MotionConfig>
  );
};

export default ContactForms;
