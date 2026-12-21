import type { Metadata } from "next";
import ContactPage from "@/features/contact";
import { parseRouteLocale } from "@/lib/i18n/route-locale";
import { createPageMetadata } from "@/lib/seo";
import { getSeoContent } from "@/lib/seo-content";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = parseRouteLocale(localeParam);
  const seo = getSeoContent("contact", locale);

  return createPageMetadata({
    title: seo.title,
    description: seo.description,
    pathname: "/contact",
    locale,
    keywords: seo.keywords,
  });
}

export default async function LocaleContactPage({ params, searchParams }: PageProps) {
  const [{ locale: localeParam }, query] = await Promise.all([params, searchParams]);
  const locale = parseRouteLocale(localeParam);
  const topic = query.for === "partner" || query.for === "corporate" ? query.for : "question";
  return <ContactPage locale={locale} topic={topic} />;
}
