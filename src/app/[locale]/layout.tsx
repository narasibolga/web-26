import { cn } from "cn";
import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { Providers } from "@/components/providers";
import { getClientMessages } from "@/i18n/client-messages";
import { brandon, notoSerif } from "@/lib/fonts";
import {
  buildLocalePageMetadata,
  localeStaticParams,
  verifyLocale,
} from "@/lib/metadata";
import { OG_LOCALE_MAP, SITE_URL } from "@/lib/site";
import "../globals.css";

type LocaleParams = { params: Promise<{ locale: string }> };

export const generateStaticParams = localeStaticParams;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: verifyLocale(locale),
    namespace: "layout",
  });
  return buildLocalePageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
  });
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const { locale } = await params;
  const verified = verifyLocale(locale);

  if (verified !== locale) {
    notFound();
  }

  setRequestLocale(verified);
  const t = await getTranslations({ locale: verified, namespace: "layout" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: t("title"),
    description: t("description"),
    url: `${SITE_URL}/${verified}`,
    inLanguage: OG_LOCALE_MAP[verified] ?? verified,
  };

  const clientMessages = await getClientMessages(verified, ["navbar"]);

  return (
    <html
      lang={verified}
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        brandon.variable,
        notoSerif.variable,
      )}
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider locale={verified} messages={clientMessages}>
          <Providers>
            <script
              type="application/ld+json"
              // JSON-LD built from developer-authored site metadata and i18n translations, not user/request-derived input; no untrusted data reaches the sink.
              dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {children}
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
