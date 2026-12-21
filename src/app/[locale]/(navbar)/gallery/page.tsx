import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { getClientMessages } from "@/i18n/client-messages";
import type { Locale } from "@/i18n/routing";
import { buildLocalePageMetadata, localeStaticParams } from "@/lib/metadata";

import { GalleryClient } from "./components/gallery-client";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gallery" });
  return buildLocalePageMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    segment: "gallery",
  });
}

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getClientMessages(locale, ["navbar", "gallery"]);

  return (
    <main>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <GalleryClient />
      </NextIntlClientProvider>
    </main>
  );
}
