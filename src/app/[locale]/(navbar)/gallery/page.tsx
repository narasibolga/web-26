import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { getClientMessages } from "@/i18n/client-messages";
import type { Locale } from "@/i18n/routing";
import { createPageMetadata, localeStaticParams } from "@/lib/metadata";

import { GalleryClient } from "./components/gallery-client";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;
export const generateMetadata = createPageMetadata("gallery", "gallery");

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
