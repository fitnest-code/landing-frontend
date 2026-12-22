import type { Metadata } from "next";
import ElaqeLinksPage from "@/features/elaqe";
import { messages } from "@/lib/i18n/messages";
import { parseRouteLocale } from "@/lib/i18n/route-locale";
import { createPageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = parseRouteLocale(localeParam);
  const t = messages[locale].links;

  return createPageMetadata({
    title: t.title,
    description: t.text,
    pathname: "/elaqe",
    locale,
    keywords: ["FitNest", "Əlaqə", "App Store", "Google Play", "WhatsApp"],
  });
}

export default async function ElaqePage({ params }: PageProps) {
  const { locale } = await params;

  return <ElaqeLinksPage t={messages[parseRouteLocale(locale)].links} />;
}
