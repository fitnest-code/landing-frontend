import type { Metadata } from "next";
import NotFoundScreen from "@/components/common/NotFoundScreen";
import { I18nProvider } from "@/lib/i18n/provider";
import { getMessages } from "@/lib/i18n/server";
import LocaleMainLayout from "./[locale]/(main)/layout";

export async function generateMetadata(): Promise<Metadata> {
  const { messages } = await getMessages();
  return { title: messages.status.notFoundTitle };
}

/** Any address that no page has. It is outside the language folder, so it brings the menu and footer itself. */
export default async function NotFound() {
  const { locale, messages } = await getMessages();
  return (
    <I18nProvider locale={locale} messages={messages}>
      <LocaleMainLayout>
        <NotFoundScreen />
      </LocaleMainLayout>
    </I18nProvider>
  );
}
