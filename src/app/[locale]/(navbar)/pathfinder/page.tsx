import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { getClientMessages } from "@/i18n/client-messages";
import type { Locale } from "@/i18n/routing";
import { getPathfinderLocationSummaries } from "@/lib/locations";
import { buildLocalePageMetadata, localeStaticParams } from "@/lib/metadata";
import { quizQuestions } from "@/lib/pathfinder";
import { buildPathfinderSceneMap } from "@/lib/pathfinder/resolve-scenes";

import { PathfinderClient } from "./components/pathfinder-client";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pathfinder" });
  return buildLocalePageMetadata({
    locale,
    title: t("title"),
    description: t("introDescription", { total: quizQuestions.length }),
    segment: "pathfinder",
  });
}

export default async function PathfinderPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getClientMessages(locale, ["pathfinder", "map"]);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <PathfinderClient
        sceneMap={buildPathfinderSceneMap()}
        locationSummaries={getPathfinderLocationSummaries(locale)}
      />
    </NextIntlClientProvider>
  );
}
