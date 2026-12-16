import type { Metadata } from "next";
import "./globals.css";
import { Onest } from "next/font/google";
import icon from "@/public/Logo.png";
import { QueryProvider } from "@/lib/providers/query-provider";
import PressEffect from "@/components/common/PressEffect";
import { ThemeProvider } from "@/lib/providers/theme-provider";
import { createAbsoluteUrl, SITE_NAME, SITE_URL } from "@/lib/seo";
import { defaultLocale, normalizeLocale } from "@/lib/i18n/config";
import { headers } from "next/headers";
import {
  GoogleTagManagerNoscript,
  SiteAnalytics,
  YandexMetrikaNoscript,
} from "@/components/analytics/site-analytics";
import { YandexPageHits } from "@/components/analytics/yandex-page-hits";
import {
  GOOGLE_SITE_VERIFICATION,
  YANDEX_VERIFICATION,
} from "@/components/analytics/constants";

// Onest covers all three locales, including Azerbaijani "ə" and Cyrillic.
const onest = Onest({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-onest-family",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  applicationName: SITE_NAME,
  title: {
    default: "FitNest",
    template: "%s | FitNest",
  },
  description:
    "FitNest ilə Bakı və Azərbaycanda idman zalları, fitness mərkəzləri və bir abunəliklə QR giriş.",
  icons: {
    icon: icon.src,
    apple: icon.src,
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
    yandex: YANDEX_VERIFICATION,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerList = await headers();
  const locale = normalizeLocale(
    headerList.get("x-fitnest-locale") ?? defaultLocale,
  );

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: createAbsoluteUrl("/"),
    logo: createAbsoluteUrl(icon.src),
    sameAs: [
      "https://www.instagram.com/fitnest_azerbaijan",
      "https://www.facebook.com/profile.php?id=61584857837005",
      "https://www.linkedin.com/company/fitnest-school",
      "https://www.tiktok.com/@fitnest_azerbaijan",
      "https://www.youtube.com/@FitNestAzerbaijan",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: createAbsoluteUrl("/"),
    inLanguage: ["az", "en", "ru"],
    potentialAction: {
      "@type": "SearchAction",
      target: createAbsoluteUrl(`/${locale}/fitness-centers?q={search_term_string}`),
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={onest.variable}
    >
      <body
        className={`${onest.className} antialiased`}
      >
        <GoogleTagManagerNoscript />
        <YandexMetrikaNoscript />
        <SiteAnalytics />
        <YandexPageHits />
        <PressEffect />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <ThemeProvider>
          <QueryProvider>
            {children}
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
