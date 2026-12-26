import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageHero } from "@/app/[locale]/(components)/_primitives/page-hero";
import type { Locale } from "@/i18n/routing";
import { buildLocalePageMetadata, localeStaticParams } from "@/lib/metadata";

import { HistoryArticle } from "./(components)/history-content/history-article";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "history" });
  return buildLocalePageMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    segment: "history",
  });
}

export default async function HistoryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "history" });

  return (
    <main>
      <PageHero
        imageSrc="/images/sibolga-panorama-1928.jpg"
        imageAlt={t("hero.imageAlt")}
        heading={t("hero.heading")}
      />
      <HistoryArticle />
    </main>
  );
}
