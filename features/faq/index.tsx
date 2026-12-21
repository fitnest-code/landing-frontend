import type { LandingFaqs } from "@/lib/api/landing";
import type { Locale } from "@/lib/i18n/config";
import { CONTACT_EMAIL, toMailtoHref } from "@/lib/constants/app-links";
import { getMessages } from "@/lib/i18n/server";
import FaqExplorer from "./FaqExplorer";
import { groupFaqs } from "./groups";

type FaqPageProps = {
  locale: Locale;
  faqs: LandingFaqs;
  email?: string | null;
};

const FaqPage = async ({ locale, faqs, email }: FaqPageProps) => {
  const { messages } = await getMessages(locale);
  const t = messages.faq;
  const contactEmail = email?.trim() || CONTACT_EMAIL;

  return (
    <div className="bg-page text-ink">
      <FaqExplorer
        groups={groupFaqs(faqs, t.other)}
        title={t.title}
        description={
          <>
            {t.contactBefore}{" "}
            <a href={toMailtoHref(contactEmail)} className="font-medium text-teal-ink underline underline-offset-4 transition-colors hover:text-heading">
              {contactEmail}
            </a>{" "}
            {t.contactAfter}
          </>
        }
      />
    </div>
  );
};

export default FaqPage;
