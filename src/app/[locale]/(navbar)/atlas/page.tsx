import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageHero } from "@/app/[locale]/(components)/_primitives/page-hero";
import { JsonLd } from "@/components/json-ld";
import type { Locale } from "@/i18n/routing";
import {
  buildBreadcrumbJsonLd,
  createPageMetadata,
  localeStaticParams,
} from "@/lib/metadata";

import { AtlasArticle } from "./components/atlas-article";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;
export const generateMetadata = createPageMetadata("atlas", "atlas");

export default async function AtlasPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "atlas" });
  const tNav = await getTranslations({ locale, namespace: "navbar" });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd({
          locale,
          segment: "atlas",
          homeLabel: tNav("links.home"),
          currentLabel: tNav("links.atlas"),
        })}
      />
      <PageHero
        imageSrc="/images/cover.webp"
        imageAlt={t("hero.imageAlt")}
        heading={t("hero.heading")}
        scrimClassName="from-black/75 via-black/25 to-black/45"
      />
      <AtlasArticle />
    </>
  );
}
