import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { JsonLd } from "@/components/json-ld";
import { getClientMessages } from "@/i18n/client-messages";
import type { Locale } from "@/i18n/routing";
import {
  buildBreadcrumbJsonLd,
  createPageMetadata,
  localeStaticParams,
} from "@/lib/metadata";

import { GalleryClient } from "./components/gallery-client";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;
export const generateMetadata = createPageMetadata("gallery", "gallery");

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tNav = await getTranslations({ locale, namespace: "navbar" });
  const messages = await getClientMessages(locale, ["navbar", "gallery"]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd({
          locale,
          segment: "gallery",
          homeLabel: tNav("links.home"),
          currentLabel: tNav("links.gallery"),
        })}
      />
      <NextIntlClientProvider locale={locale} messages={messages}>
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <GalleryClient />
        </Suspense>
      </NextIntlClientProvider>
    </>
  );
}
