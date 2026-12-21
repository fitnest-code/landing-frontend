import Container from "@/components/common/Container";
import CallButtons from "@/features/contact/CallButtons";
import ContactForm from "@/features/contact/ContactForm";
import SectionHeading from "@/features/home/components/SectionHeading";
import { getLandingContact } from "@/lib/api/landing-server";
import { CONTACT_PHONE } from "@/lib/constants/app-links";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/server";

const CARD = "rounded-3xl border border-border-muted bg-surface p-5 sm:p-8";

const FeedbackPage = async ({ locale }: { locale: Locale }) => {
  const [{ messages: t }, contact] = await Promise.all([getMessages(locale), getLandingContact()]);

  return (
    <div className="overflow-x-clip bg-page text-ink">
      <section className="bg-[radial-gradient(60%_420px_at_50%_0,rgb(0_219_219/0.16),transparent)] pt-14 pb-section md:pt-20">
        <Container className="flex flex-col items-center gap-12">
          <SectionHeading centered titleAs="h1" title={t.feedback.title} description={t.feedback.subtitle} />
          <div className="flex w-full max-w-3xl flex-col gap-5">
            <div className={CARD}>
              <ContactForm feedback />
            </div>
            <div className={`${CARD} flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between`}>
              <div className="flex flex-col gap-1">
                <h2 className="text-xl font-medium text-heading">{t.contact.talkTitle}</h2>
                <p className="text-sm leading-6 text-title">{t.contact.hours}</p>
              </div>
              <CallButtons phone={contact.phone || CONTACT_PHONE} t={t.contact} className="sm:flex-row" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default FeedbackPage;
