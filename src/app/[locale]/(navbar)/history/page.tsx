import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageHero } from "@/app/[locale]/(components)/_primitives/page-hero";
import { JsonLd } from "@/components/json-ld";
import type { Locale } from "@/i18n/routing";
import {
  buildBreadcrumbJsonLd,
  createPageMetadata,
  localeStaticParams,
} from "@/lib/metadata";

import { HistoryArticle } from "./components/history-article";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;
export const generateMetadata = createPageMetadata("history", "history");

export default async function HistoryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "history" });
  const tNav = await getTranslations({ locale, namespace: "navbar" });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd({
          locale,
          segment: "history",
          homeLabel: tNav("links.home"),
          currentLabel: tNav("links.history"),
        })}
      />
      <PageHero
        imageSrc="/images/sibolga-panorama-1928.webp"
        imageAlt={t("hero.imageAlt")}
        heading={t("hero.heading")}
      />
      <HistoryArticle />
    </>
  );
}
