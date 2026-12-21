import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { getClientMessages } from "@/i18n/client-messages";
import type { Locale } from "@/i18n/routing";
import { buildLocalePageMetadata, localeStaticParams } from "@/lib/metadata";

import { PathfinderClient } from "./components/pathfinder-client";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pathfinder" });
  return buildLocalePageMetadata({
    locale,
    title: t("title"),
    description: t("title"),
    segment: "pathfinder",
  });
}

export default async function PathfinderPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getClientMessages(locale, ["pathfinder"]);

  return (
    <main className="bg-background px-6 pt-28 pb-12 md:px-12 md:pt-44 md:pb-20">
      <NextIntlClientProvider locale={locale} messages={messages}>
        <PathfinderClient />
      </NextIntlClientProvider>
    </main>
  );
}
